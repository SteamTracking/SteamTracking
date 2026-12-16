const __vite__mapDeps = (
  _,
  _ = __vite__mapDeps,
  _ = _._ ||
    (_._ = [
      "./chunk~8cde87c702.js",
      "./chunk~d3515eca4e.js",
      "../../css/react/chunk~8cde87c702.css",
      "./chunk~0280da068b.js",
      "../../css/react/chunk~0280da068b.css",
    ]),
) => _.map((_) => _[_]);
import {
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
} from "./chunk~d3515eca4e.js";
var _ = (_, _, _) => {
    let _ = _.lastIndexOf(`?`),
      _ = _[_ === -1 || _ < _.lastIndexOf(`/`) ? _ : _.slice(0, _)];
    return _
      ? typeof _ == `function`
        ? _()
        : Promise.resolve(_)
      : new Promise((_, _) => {
          (typeof queueMicrotask == `function` ? queueMicrotask : setTimeout)(
            _.bind(
              null,
              Error(
                `Unknown variable dynamic import: ` +
                  _ +
                  (_.split(`/`).length === _
                    ? ``
                    : `. Note that variables only represent file names one level deep.`),
              ),
            ),
          );
        });
  },
  _ = (function (_) {
    return (
      (_[(_.EBrowserType_OffScreen = 0)] = `EBrowserType_OffScreen`),
      (_[(_.EBrowserType_OpenVROverlay = 1)] = `EBrowserType_OpenVROverlay`),
      (_[(_.EBrowserType_OpenVROverlay_Dashboard = 2)] =
        `EBrowserType_OpenVROverlay_Dashboard`),
      (_[(_.EBrowserType_DirectHWND = 3)] = `EBrowserType_DirectHWND`),
      (_[(_.EBrowserType_DirectHWND_Borderless = 4)] =
        `EBrowserType_DirectHWND_Borderless`),
      (_[(_.EBrowserType_ChildHWNDNative = 6)] =
        `EBrowserType_ChildHWNDNative`),
      (_[(_.EBrowserType_Offscreen_SteamUI = 12)] =
        `EBrowserType_Offscreen_SteamUI`),
      (_[(_.EBrowserType_OpenVROverlay_Subview = 13)] =
        `EBrowserType_OpenVROverlay_Subview`),
      _
    );
  })({});
function _(_) {
  return (
    _ == _.EBrowserType_OpenVROverlay ||
    _ == _.EBrowserType_OpenVROverlay_Dashboard ||
    _ == _.EBrowserType_OpenVROverlay_Subview
  );
}
function _(_, _, _) {
  return _ == null || isNaN(_) ? _ : Math.max(_, Math.min(_, _));
}
var _ = {
  base: () => `${_.PROJECT_ROOT}`,
  root: () => `/`,
  other: (_) => `/`,
  oldgods: () => `/oldgods`,
  cityneversleeps: () => `/cityneversleeps`,
};
function _(_) {
  var _ = [...arguments].slice(1);
  throw Error(
    typeof _ == `number`
      ? `[MobX] minified error nr: ` +
          _ +
          (_.length ? ` ` + _.map(String).join(`,`) : ``) +
          `. Find the full error at: https://github.com/mobxjs/mobx/blob/main/packages/mobx/src/errors.ts`
      : `[MobX] ` + _,
  );
}
var _ = {};
function _() {
  return typeof globalThis < `u`
    ? globalThis
    : typeof window < `u`
      ? window
      : typeof global < `u`
        ? global
        : typeof self < `u`
          ? self
          : _;
}
var _ = Object.assign,
  _ = Object.getOwnPropertyDescriptor,
  _ = Object.defineProperty,
  _ = Object.prototype,
  _ = [];
Object.freeze(_);
var _ = {};
Object.freeze(_);
var _ = typeof Proxy < `u`,
  _ = Object.toString();
function _() {
  _ || _(`Proxy not available`);
}
function _(_) {
  var _ = !1;
  return function () {
    if (!_) return ((_ = !0), _.apply(this, arguments));
  };
}
var _ = function () {};
function _(_) {
  return typeof _ == `function`;
}
function _(_) {
  switch (typeof _) {
    case `string`:
    case `symbol`:
    case `number`:
      return !0;
  }
  return !1;
}
function _(_) {
  return typeof _ == `object` && !!_;
}
function _(_) {
  if (!_(_)) return !1;
  var _ = Object.getPrototypeOf(_);
  if (_ == null) return !0;
  var _ = Object.hasOwnProperty.call(_, `constructor`) && _.constructor;
  return typeof _ == `function` && _.toString() === _;
}
function _(_) {
  var _ = _?.constructor;
  return _
    ? _.name === `GeneratorFunction` || _.displayName === `GeneratorFunction`
    : !1;
}
function _(_, _, _) {
  _(_, _, {
    enumerable: !1,
    writable: !0,
    configurable: !0,
    value: _,
  });
}
function _(_, _, _) {
  _(_, _, {
    enumerable: !1,
    writable: !1,
    configurable: !0,
    value: _,
  });
}
function _(_, _) {
  var _ = `isMobX` + _;
  return (
    (_.prototype[_] = !0),
    function (_) {
      return _(_) && _[_] === !0;
    }
  );
}
function _(_) {
  return _ != null && Object.prototype.toString.call(_) === `[object Map]`;
}
function _(_) {
  var _ = Object.getPrototypeOf(_),
    _ = Object.getPrototypeOf(_);
  return Object.getPrototypeOf(_) === null;
}
function _(_) {
  return _ != null && Object.prototype.toString.call(_) === `[object Set]`;
}
var _ = Object.getOwnPropertySymbols !== void 0;
function _(_) {
  var _ = Object.keys(_);
  if (!_) return _;
  var _ = Object.getOwnPropertySymbols(_);
  return _.length
    ? [].concat(
        _,
        _.filter(function (_) {
          return _.propertyIsEnumerable.call(_, _);
        }),
      )
    : _;
}
var _ =
  typeof Reflect < `u` && Reflect.ownKeys
    ? Reflect.ownKeys
    : _
      ? function (_) {
          return Object.getOwnPropertyNames(_).concat(
            Object.getOwnPropertySymbols(_),
          );
        }
      : Object.getOwnPropertyNames;
function _(_) {
  return _ === null ? null : typeof _ == `object` ? `` + _ : _;
}
function _(_, _) {
  return _.hasOwnProperty.call(_, _);
}
var _ =
  Object.getOwnPropertyDescriptors ||
  function (_) {
    var _ = {};
    return (
      _(_).forEach(function (_) {
        _[_] = _(_, _);
      }),
      _
    );
  };
function _(_, _) {
  return !!(_ & _);
}
function _(_, _, _) {
  return (_ ? (_ |= _) : (_ &= ~_), _);
}
function _(_, _) {
  (_ == null || _ > _.length) && (_ = _.length);
  for (var _ = 0, _ = Array(_); _ < _; _++) _[_] = _[_];
  return _;
}
function _(_, _) {
  for (var _ = 0; _ < _.length; _++) {
    var _ = _[_];
    ((_.enumerable = _.enumerable || !1),
      (_.configurable = !0),
      `value` in _ && (_.writable = !0),
      Object.defineProperty(_, _(_.key), _));
  }
}
function _(_, _, _) {
  return (
    _ && _(_.prototype, _),
    _ && _(_, _),
    Object.defineProperty(_, "prototype", {
      writable: !1,
    }),
    _
  );
}
function _(_, _) {
  var _ = (typeof Symbol < `u` && _[Symbol.iterator]) || _[`@@iterator`];
  if (_) return (_ = _.call(_)).next.bind(_);
  if (
    Array.isArray(_) ||
    (_ = _(_)) ||
    (_ && _ && typeof _.length == `number`)
  ) {
    _ && (_ = _);
    var _ = 0;
    return function () {
      return _ >= _.length
        ? {
            done: !0,
          }
        : {
            done: !1,
            value: _[_++],
          };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function _() {
  return (
    (_ = Object.assign
      ? Object.assign.bind()
      : function (_) {
          for (var _ = 1; _ < arguments.length; _++) {
            var _ = arguments[_];
            for (var _ in _) ({}).hasOwnProperty.call(_, _) && (_[_] = _[_]);
          }
          return _;
        }),
    _.apply(null, arguments)
  );
}
function _(_, _) {
  ((_.prototype = Object.create(_.prototype)),
    (_.prototype.constructor = _),
    _(_, _));
}
function _(_, _) {
  return (
    (_ = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (_, _) {
          return ((_.__proto__ = _), _);
        }),
    _(_, _)
  );
}
function _(_, _) {
  if (typeof _ != `object` || !_) return _;
  var _ = _[Symbol.toPrimitive];
  if (_ !== void 0) {
    var _ = _.call(_, _ || `default`);
    if (typeof _ != `object`) return _;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (_ === `string` ? String : Number)(_);
}
function _(_) {
  var _ = _(_, `string`);
  return typeof _ == `symbol` ? _ : _ + ``;
}
function _(_, _) {
  if (_) {
    if (typeof _ == `string`) return _(_, _);
    var _ = {}.toString.call(_).slice(8, -1);
    return (
      _ === `Object` && _.constructor && (_ = _.constructor.name),
      _ === `Map` || _ === `Set`
        ? Array.from(_)
        : _ === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(_)
          ? _(_, _)
          : void 0
    );
  }
}
var _ = Symbol(`mobx-stored-annotations`);
function _(_) {
  function _(_, _) {
    if (_(_)) return _.decorate_20223_(_, _);
    _(_, _, _);
  }
  return Object.assign(_, _);
}
function _(_, _, _) {
  (_(_, _) || _(_, _, _({}, _[_])), _(_) || (_[_][_] = _));
}
function _(_) {
  return (_(_, _) || _(_, _, _({}, _[_])), _[_]);
}
function _(_) {
  return typeof _ == `object` && typeof _.kind == `string`;
}
var _ = Symbol(`mobx administration`),
  _ = (function () {
    function _(_) {
      (_ === void 0 && (_ = `Atom`),
        (this.name_ = void 0),
        (this.flags_ = 0),
        (this.observers_ = new Set()),
        (this.lastAccessedBy_ = 0),
        (this.lowestObserverState_ = _.NOT_TRACKING_),
        (this.onBOL = void 0),
        (this.onBUOL = void 0),
        (this.name_ = _));
    }
    var _ = _.prototype;
    return (
      (_.onBO = function () {
        this.onBOL &&
          this.onBOL.forEach(function (_) {
            return _();
          });
      }),
      (_.onBUO = function () {
        this.onBUOL &&
          this.onBUOL.forEach(function (_) {
            return _();
          });
      }),
      (_.reportObserved = function () {
        return _(this);
      }),
      (_.reportChanged = function () {
        (_(), _(this), _());
      }),
      (_.toString = function () {
        return this.name_;
      }),
      _(_, [
        {
          key: `isBeingObserved`,
          get: function () {
            return _(this.flags_, _.isBeingObservedMask_);
          },
          set: function (_) {
            this.flags_ = _(this.flags_, _.isBeingObservedMask_, _);
          },
        },
        {
          key: `isPendingUnobservation`,
          get: function () {
            return _(this.flags_, _.isPendingUnobservationMask_);
          },
          set: function (_) {
            this.flags_ = _(this.flags_, _.isPendingUnobservationMask_, _);
          },
        },
        {
          key: `diffValue`,
          get: function () {
            return +!!_(this.flags_, _.diffValueMask_);
          },
          set: function (_) {
            this.flags_ = _(this.flags_, _.diffValueMask_, _ === 1);
          },
        },
      ])
    );
  })();
((_.isBeingObservedMask_ = 1),
  (_.isPendingUnobservationMask_ = 2),
  (_.diffValueMask_ = 4));
var _ = _(`Atom`, _);
function _(_, _, _) {
  (_ === void 0 && (_ = _), _ === void 0 && (_ = _));
  var _ = new _(_);
  return (_ !== _ && _(_, _), _ !== _ && _(_, _), _);
}
function _(_, _) {
  return _ === _;
}
function _(_, _) {
  return _(_, _);
}
function _(_, _) {
  return _(_, _, 1);
}
function _(_, _) {
  return Object._
    ? Object._(_, _)
    : _ === _
      ? _ !== 0 || 1 / _ == 1 / _
      : _ !== _ && _ !== _;
}
var _ = {
  identity: _,
  structural: _,
  default: _,
  shallow: _,
};
function _(_, _, _) {
  return _(_)
    ? _
    : Array.isArray(_)
      ? _.array(_, {
          name: _,
        })
      : _(_)
        ? _.object(_, void 0, {
            name: _,
          })
        : _(_)
          ? _.map(_, {
              name: _,
            })
          : _(_)
            ? _.set(_, {
                name: _,
              })
            : typeof _ == `function` && !_(_) && !_(_)
              ? _(_)
                ? _(_)
                : _(_, _)
              : _;
}
function _(_, _, _) {
  if (_ == null || _(_) || _(_) || _(_) || _(_)) return _;
  if (Array.isArray(_))
    return _.array(_, {
      name: _,
      deep: !1,
    });
  if (_(_))
    return _.object(_, void 0, {
      name: _,
      deep: !1,
    });
  if (_(_))
    return _.map(_, {
      name: _,
      deep: !1,
    });
  if (_(_))
    return _.set(_, {
      name: _,
      deep: !1,
    });
}
function _(_) {
  return _;
}
function _(_, _) {
  return _(_, _) ? _ : _;
}
var _ = `override`;
function _(_) {
  return _.annotationType_ === _;
}
function _(_, _) {
  return {
    annotationType_: _,
    options_: _,
    make_: _,
    extend_: _,
    decorate_20223_: _,
  };
}
function _(_, _, _, _) {
  var _;
  return (_ = this.options_) != null && _.bound
    ? this.extend_(_, _, _, !1) === null
      ? 0
      : 1
    : _ === _.target_
      ? this.extend_(_, _, _, !1) === null
        ? 0
        : 2
      : _(_.value)
        ? 1
        : (_(_, _, _(_, this, _, _, !1)), 2);
}
function _(_, _, _, _) {
  var _ = _(_, this, _, _);
  return _.defineProperty_(_, _, _);
}
function _(_, _) {
  var _ = _.kind,
    _ = _.name,
    _ = _.addInitializer,
    _ = this,
    _ = function (_) {
      return _(
        _.options_?.name ?? _.toString(),
        _,
        _.options_?.autoAction ?? !1,
      );
    };
  if (_ == `field`)
    return function (_) {
      var _,
        _ = _;
      return (
        _(_) || (_ = _(_)),
        (_ = _.options_) != null &&
          _.bound &&
          ((_ = _.bind(this)), (_.isMobxAction = !0)),
        _
      );
    };
  if (_ == `method`) {
    var _;
    return (
      _(_) || (_ = _(_)),
      (_ = this.options_) != null &&
        _.bound &&
        _(function () {
          var _ = this,
            _ = _[_].bind(_);
          ((_.isMobxAction = !0), (_[_] = _));
        }),
      _
    );
  }
  _(
    `Cannot apply '` +
      _.annotationType_ +
      `' to '` +
      String(_) +
      `' (kind: ` +
      _ +
      `):` +
      (`
'` +
        _.annotationType_ +
        `' can only be used on properties with a function value.`),
  );
}
function _(_, _, _, _) {
  (_.annotationType_, _.value);
}
function _(_, _, _, _, _) {
  var _, _;
  (_ === void 0 && (_ = _.safeDescriptors), _(_, _, _, _));
  var _ = _.value;
  return (
    (_ = _.options_) != null && _.bound && (_ = _.bind(_.proxy_ ?? _.target_)),
    {
      value: _(
        _.options_?.name ?? _.toString(),
        _,
        _.options_?.autoAction ?? !1,
        (_ = _.options_) != null && _.bound ? (_.proxy_ ?? _.target_) : void 0,
      ),
      configurable: !_ || _.isPlainObject_,
      enumerable: !1,
      writable: !_,
    }
  );
}
function _(_, _) {
  return {
    annotationType_: _,
    options_: _,
    make_: _,
    extend_: _,
    decorate_20223_: _,
  };
}
function _(_, _, _, _) {
  var _;
  return _ === _.target_
    ? this.extend_(_, _, _, !1) === null
      ? 0
      : 2
    : (_ = this.options_) != null &&
        _.bound &&
        (!_(_.target_, _) || !_(_.target_[_])) &&
        this.extend_(_, _, _, !1) === null
      ? 0
      : _(_.value)
        ? 1
        : (_(_, _, _(_, this, _, _, !1, !1)), 2);
}
function _(_, _, _, _) {
  var _ = _(_, this, _, _, this.options_?.bound);
  return _.defineProperty_(_, _, _);
}
function _(_, _) {
  var _,
    _ = _.name,
    _ = _.addInitializer;
  return (
    _(_) || (_ = _(_)),
    (_ = this.options_) != null &&
      _.bound &&
      _(function () {
        var _ = this,
          _ = _[_].bind(_);
        ((_.isMobXFlow = !0), (_[_] = _));
      }),
    _
  );
}
function _(_, _, _, _) {
  (_.annotationType_, _.value);
}
function _(_, _, _, _, _, _) {
  (_ === void 0 && (_ = _.safeDescriptors), _(_, _, _, _));
  var _ = _.value;
  return (
    _(_) || (_ = _(_)),
    _ && ((_ = _.bind(_.proxy_ ?? _.target_)), (_.isMobXFlow = !0)),
    {
      value: _,
      configurable: !_ || _.isPlainObject_,
      enumerable: !1,
      writable: !_,
    }
  );
}
function _(_, _) {
  return {
    annotationType_: _,
    options_: _,
    make_: _,
    extend_: _,
    decorate_20223_: _,
  };
}
function _(_, _, _) {
  return this.extend_(_, _, _, !1) === null ? 0 : 1;
}
function _(_, _, _, _) {
  return (
    _(_, this, _, _),
    _.defineComputedProperty_(
      _,
      _({}, this.options_, {
        get: _.get,
        set: _.set,
      }),
      _,
    )
  );
}
function _(_, _) {
  var _ = this,
    _ = _.name,
    _ = _.addInitializer;
  return (
    _(function () {
      var _ = _(this)[_],
        _ = _({}, _.options_, {
          get: _,
          context: this,
        });
      ((_.name ||= `ObservableObject.` + _.toString()),
        _.values_.set(_, new _(_)));
    }),
    function () {
      return this[_].getObservablePropValue_(_);
    }
  );
}
function _(_, _, _, _) {
  (_.annotationType_, _.get);
}
function _(_, _) {
  return {
    annotationType_: _,
    options_: _,
    make_: _,
    extend_: _,
    decorate_20223_: _,
  };
}
function _(_, _, _) {
  return this.extend_(_, _, _, !1) === null ? 0 : 1;
}
function _(_, _, _, _) {
  return (
    _(_, this, _, _),
    _.defineObservableProperty_(_, _.value, this.options_?.enhancer ?? _, _)
  );
}
function _(_, _) {
  var _ = this,
    _ = _.kind,
    _ = _.name,
    _ = new WeakSet();
  function _(_, _) {
    var _ = _(_)[_],
      _ = new _(
        _,
        _.options_?.enhancer ?? _,
        `ObservableObject.` + _.toString(),
        !1,
      );
    (_.values_.set(_, _), _.add(_));
  }
  if (_ == `accessor`)
    return {
      get: function () {
        return (
          _.has(this) || _(this, _.get.call(this)),
          this[_].getObservablePropValue_(_)
        );
      },
      set: function (_) {
        return (
          _.has(this) || _(this, _), this[_].setObservablePropValue_(_, _)
        );
      },
      init: function (_) {
        return (_.has(this) || _(this, _), _);
      },
    };
}
function _(_, _, _, _) {
  _.annotationType_;
}
var _ = `true`,
  _ = _();
function _(_) {
  return {
    annotationType_: _,
    options_: _,
    make_: _,
    extend_: _,
    decorate_20223_: _,
  };
}
function _(_, _, _, _) {
  var _;
  if (_.get) return _.make_(_, _, _, _);
  if (_.set) {
    var _ = _(_.set) ? _.set : _(_.toString(), _.set);
    return _ === _.target_
      ? _.defineProperty_(_, {
          configurable: !_.safeDescriptors || _.isPlainObject_,
          set: _,
        }) === null
        ? 0
        : 2
      : (_(_, _, {
          configurable: !0,
          set: _,
        }),
        2);
  }
  if (_ !== _.target_ && typeof _.value == `function`) {
    var _;
    if (_(_.value)) {
      var _;
      return ((_ = this.options_) != null && _.autoBind ? _.bound : _).make_(
        _,
        _,
        _,
        _,
      );
    }
    return ((_ = this.options_) != null && _.autoBind ? _.bound : _).make_(
      _,
      _,
      _,
      _,
    );
  }
  var _ = this.options_?.deep === !1 ? _.ref : _;
  return (
    typeof _.value == `function` &&
      (_ = this.options_) != null &&
      _.autoBind &&
      (_.value = _.value.bind(_.proxy_ ?? _.target_)),
    _.make_(_, _, _, _)
  );
}
function _(_, _, _, _) {
  var _;
  return _.get
    ? _.extend_(_, _, _, _)
    : _.set
      ? _.defineProperty_(
          _,
          {
            configurable: !_.safeDescriptors || _.isPlainObject_,
            set: _(_.toString(), _.set),
          },
          _,
        )
      : (typeof _.value == `function` &&
          (_ = this.options_) != null &&
          _.autoBind &&
          (_.value = _.value.bind(_.proxy_ ?? _.target_)),
        (this.options_?.deep === !1 ? _.ref : _).extend_(_, _, _, _));
}
function _(_, _) {
  _(`'` + this.annotationType_ + `' cannot be used as a decorator`);
}
var _ = `observable`,
  _ = `observable.ref`,
  _ = `observable.shallow`,
  _ = `observable.struct`,
  _ = {
    deep: !0,
    name: void 0,
    defaultDecorator: void 0,
    proxy: !0,
  };
Object.freeze(_);
function _(_) {
  return _ || _;
}
var _ = _(_),
  _ = _(_, {
    enhancer: _,
  }),
  _ = _(_, {
    enhancer: _,
  }),
  _ = _(_, {
    enhancer: _,
  }),
  _ = _(_);
function _(_) {
  return _.deep === !0 ? _ : _.deep === !1 ? _ : _(_.defaultDecorator);
}
function _(_) {
  return _ ? (_.defaultDecorator ?? _(_)) : void 0;
}
function _(_) {
  return _ ? (_.options_?.enhancer ?? _) : _;
}
function _(_, _, _) {
  if (_(_)) return _.decorate_20223_(_, _);
  if (_(_)) _(_, _, _);
  else
    return _(_)
      ? _
      : _(_)
        ? _.object(_, _, _)
        : Array.isArray(_)
          ? _.array(_, _)
          : _(_)
            ? _.map(_, _)
            : _(_)
              ? _.set(_, _)
              : typeof _ == `object` && _
                ? _
                : _.box(_, _);
}
_(_, _);
var _ = _(_, {
    box: function (_, _) {
      var _ = _(_);
      return new _(_, _(_), _.name, !0, _.equals);
    },
    array: function (_, _) {
      var _ = _(_);
      return (_.useProxies === !1 || _.proxy === !1 ? _ : _)(_, _(_), _.name);
    },
    map: function (_, _) {
      var _ = _(_);
      return new _(_, _(_), _.name);
    },
    set: function (_, _) {
      var _ = _(_);
      return new _(_, _(_), _.name);
    },
    object: function (_, _, _) {
      return _(function () {
        return _(
          _.useProxies === !1 || _?.proxy === !1 ? _({}, _) : _({}, _),
          _,
          _,
        );
      });
    },
    ref: _(_),
    shallow: _(_),
    deep: _,
    struct: _(_),
  }),
  _ = `computed`,
  _ = `computed.struct`,
  _ = _(_),
  _ = _(_, {
    equals: _.structural,
  }),
  _ = function (_, _) {
    if (_(_)) return _.decorate_20223_(_, _);
    if (_(_)) return _(_, _, _);
    if (_(_)) return _(_(_, _));
    var _ = _(_) ? _ : {};
    return ((_.get = _), (_.name ||= _.name || ``), new _(_));
  };
(Object.assign(_, _), (_.struct = _(_)));
var _ = 0,
  _ = 1,
  _ = _(function () {}, `name`)?.configurable ?? !1,
  _ = {
    value: `action`,
    configurable: !0,
    writable: !1,
    enumerable: !1,
  };
function _(_, _, _, _) {
  _ === void 0 && (_ = !1);
  function _() {
    return _(_, _, _, _ || this, arguments);
  }
  return (
    (_.isMobxAction = !0),
    (_.toString = function () {
      return _.toString();
    }),
    _ && ((_.value = _), _(_, `name`, _)),
    _
  );
}
function _(_, _, _, _, _) {
  var _ = _(_, _, _, _);
  try {
    return _.apply(_, _);
  } catch (_) {
    throw ((_.error_ = _), _);
  } finally {
    _(_);
  }
}
function _(_, _, _, _) {
  var _ = !1,
    _ = 0,
    _ = _.trackingDerivation,
    _ = !_ || !_;
  _();
  var _ = _.allowStateChanges;
  _ && (_(), (_ = _(!0)));
  var _ = _(!0),
    _ = {
      runAsAction_: _,
      prevDerivation_: _,
      prevAllowStateChanges_: _,
      prevAllowStateReads_: _,
      notifySpy_: _,
      startTime_: _,
      actionId_: _++,
      parentActionId_: _,
    };
  return ((_ = _.actionId_), _);
}
function _(_) {
  (_ !== _.actionId_ && _(30),
    (_ = _.parentActionId_),
    _.error_ !== void 0 && (_.suppressReactionErrors = !0),
    _(_.prevAllowStateChanges_),
    _(_.prevAllowStateReads_),
    _(),
    _.runAsAction_ && _(_.prevDerivation_),
    (_.suppressReactionErrors = !1));
}
function _(_, _) {
  var _ = _(_);
  try {
    return _();
  } finally {
    _(_);
  }
}
function _(_) {
  var _ = _.allowStateChanges;
  return ((_.allowStateChanges = _), _);
}
function _(_) {
  _.allowStateChanges = _;
}
var _ = (function (_) {
    function _(_, _, _, _, _) {
      var _;
      return (
        _ === void 0 && (_ = `ObservableValue`),
        _ === void 0 && (_ = !0),
        _ === void 0 && (_ = _.default),
        (_ = _.call(this, _) || this),
        (_.enhancer = void 0),
        (_.name_ = void 0),
        (_.equals = void 0),
        (_.hasUnreportedChange_ = !1),
        (_.interceptors_ = void 0),
        (_.changeListeners_ = void 0),
        (_.value_ = void 0),
        (_.dehancer = void 0),
        (_.enhancer = _),
        (_.name_ = _),
        (_.equals = _),
        (_.value_ = _(_, void 0, _)),
        _
      );
    }
    _(_, _);
    var _ = _.prototype;
    return (
      (_.dehanceValue = function (_) {
        return this.dehancer === void 0 ? _ : this.dehancer(_);
      }),
      (_.set = function (_) {
        (this.value_,
          (_ = this.prepareNewValue_(_)),
          _ !== _.UNCHANGED && this.setNewValue_(_));
      }),
      (_.prepareNewValue_ = function (_) {
        if (_(this)) {
          var _ = _(this, {
            object: this,
            type: _,
            newValue: _,
          });
          if (!_) return _.UNCHANGED;
          _ = _.newValue;
        }
        return (
          (_ = this.enhancer(_, this.value_, this.name_)),
          this.equals(this.value_, _) ? _.UNCHANGED : _
        );
      }),
      (_.setNewValue_ = function (_) {
        var _ = this.value_;
        ((this.value_ = _),
          this.reportChanged(),
          _(this) &&
            _(this, {
              type: _,
              object: this,
              newValue: _,
              oldValue: _,
            }));
      }),
      (_.get = function () {
        return (this.reportObserved(), this.dehanceValue(this.value_));
      }),
      (_.intercept_ = function (_) {
        return _(this, _);
      }),
      (_.observe_ = function (_, _) {
        return (
          _ &&
            _({
              observableKind: `value`,
              debugObjectName: this.name_,
              object: this,
              type: _,
              newValue: this.value_,
              oldValue: void 0,
            }),
          _(this, _)
        );
      }),
      (_.raw = function () {
        return this.value_;
      }),
      (_.toJSON = function () {
        return this.get();
      }),
      (_.toString = function () {
        return this.name_ + `[` + this.value_ + `]`;
      }),
      (_.valueOf = function () {
        return _(this.get());
      }),
      (_[Symbol.toPrimitive] = function () {
        return this.valueOf();
      }),
      _
    );
  })(_),
  _ = (function () {
    function _(_) {
      ((this.dependenciesState_ = _.NOT_TRACKING_),
        (this.observing_ = []),
        (this.newObserving_ = null),
        (this.observers_ = new Set()),
        (this.runId_ = 0),
        (this.lastAccessedBy_ = 0),
        (this.lowestObserverState_ = _.UP_TO_DATE_),
        (this.unboundDepsCount_ = 0),
        (this.value_ = new _(null)),
        (this.name_ = void 0),
        (this.triggeredBy_ = void 0),
        (this.flags_ = 0),
        (this.derivation = void 0),
        (this.setter_ = void 0),
        (this.isTracing_ = _.NONE),
        (this.scope_ = void 0),
        (this.equals_ = void 0),
        (this.requiresReaction_ = void 0),
        (this.keepAlive_ = void 0),
        (this.onBOL = void 0),
        (this.onBUOL = void 0),
        _.get || _(31),
        (this.derivation = _.get),
        (this.name_ = _.name || `ComputedValue`),
        _.set && (this.setter_ = _(`ComputedValue-setter`, _.set)),
        (this.equals_ =
          _.equals ||
          (_.compareStructural || _.struct ? _.structural : _.default)),
        (this.scope_ = _.context),
        (this.requiresReaction_ = _.requiresReaction),
        (this.keepAlive_ = !!_.keepAlive));
    }
    var _ = _.prototype;
    return (
      (_.onBecomeStale_ = function () {
        _(this);
      }),
      (_.onBO = function () {
        this.onBOL &&
          this.onBOL.forEach(function (_) {
            return _();
          });
      }),
      (_.onBUO = function () {
        this.onBUOL &&
          this.onBUOL.forEach(function (_) {
            return _();
          });
      }),
      (_.get = function () {
        if (
          (this.isComputing && _(32, this.name_, this.derivation),
          _.inBatch === 0 && this.observers_.size === 0 && !this.keepAlive_)
        )
          _(this) &&
            (this.warnAboutUntrackedRead_(),
            _(),
            (this.value_ = this.computeValue_(!1)),
            _());
        else if ((_(this), _(this))) {
          var _ = _.trackingContext;
          (this.keepAlive_ && !_ && (_.trackingContext = this),
            this.trackAndCompute() && _(this),
            (_.trackingContext = _));
        }
        var _ = this.value_;
        if (_(_)) throw _.cause;
        return _;
      }),
      (_.set = function (_) {
        if (this.setter_) {
          (this.isRunningSetter && _(33, this.name_),
            (this.isRunningSetter = !0));
          try {
            this.setter_.call(this.scope_, _);
          } finally {
            this.isRunningSetter = !1;
          }
        } else _(34, this.name_);
      }),
      (_.trackAndCompute = function () {
        var _ = this.value_,
          _ = this.dependenciesState_ === _.NOT_TRACKING_,
          _ = this.computeValue_(!0),
          _ = _ || _(_) || _(_) || !this.equals_(_, _);
        return (_ && (this.value_ = _), _);
      }),
      (_.computeValue_ = function (_) {
        this.isComputing = !0;
        var _ = _(!1),
          _;
        if (_) _ = _(this, this.derivation, this.scope_);
        else if (_.disableErrorBoundaries === !0)
          _ = this.derivation.call(this.scope_);
        else
          try {
            _ = this.derivation.call(this.scope_);
          } catch (_) {
            _ = new _(_);
          }
        return (_(_), (this.isComputing = !1), _);
      }),
      (_.suspend_ = function () {
        this.keepAlive_ || (_(this), (this.value_ = void 0));
      }),
      (_.observe_ = function (_, _) {
        var _ = this,
          _ = !0,
          _ = void 0;
        return _(function () {
          var _ = _.get();
          if (!_ || _) {
            var _ = _();
            (_({
              observableKind: `computed`,
              debugObjectName: _.name_,
              type: _,
              object: _,
              newValue: _,
              oldValue: _,
            }),
              _(_));
          }
          ((_ = !1), (_ = _));
        });
      }),
      (_.warnAboutUntrackedRead_ = function () {}),
      (_.toString = function () {
        return this.name_ + `[` + this.derivation.toString() + `]`;
      }),
      (_.valueOf = function () {
        return _(this.get());
      }),
      (_[Symbol.toPrimitive] = function () {
        return this.valueOf();
      }),
      _(_, [
        {
          key: `isComputing`,
          get: function () {
            return _(this.flags_, _.isComputingMask_);
          },
          set: function (_) {
            this.flags_ = _(this.flags_, _.isComputingMask_, _);
          },
        },
        {
          key: `isRunningSetter`,
          get: function () {
            return _(this.flags_, _.isRunningSetterMask_);
          },
          set: function (_) {
            this.flags_ = _(this.flags_, _.isRunningSetterMask_, _);
          },
        },
        {
          key: `isBeingObserved`,
          get: function () {
            return _(this.flags_, _.isBeingObservedMask_);
          },
          set: function (_) {
            this.flags_ = _(this.flags_, _.isBeingObservedMask_, _);
          },
        },
        {
          key: `isPendingUnobservation`,
          get: function () {
            return _(this.flags_, _.isPendingUnobservationMask_);
          },
          set: function (_) {
            this.flags_ = _(this.flags_, _.isPendingUnobservationMask_, _);
          },
        },
        {
          key: `diffValue`,
          get: function () {
            return +!!_(this.flags_, _.diffValueMask_);
          },
          set: function (_) {
            this.flags_ = _(this.flags_, _.diffValueMask_, _ === 1);
          },
        },
      ])
    );
  })();
((_.isComputingMask_ = 1),
  (_.isRunningSetterMask_ = 2),
  (_.isBeingObservedMask_ = 4),
  (_.isPendingUnobservationMask_ = 8),
  (_.diffValueMask_ = 16));
var _ = _(`ComputedValue`, _),
  _;
(function (_) {
  ((_[(_.NOT_TRACKING_ = -1)] = `NOT_TRACKING_`),
    (_[(_.UP_TO_DATE_ = 0)] = `UP_TO_DATE_`),
    (_[(_.POSSIBLY_STALE_ = 1)] = `POSSIBLY_STALE_`),
    (_[(_.STALE_ = 2)] = `STALE_`));
})((_ ||= {}));
var _;
(function (_) {
  ((_[(_.NONE = 0)] = `NONE`),
    (_[(_.LOG = 1)] = `LOG`),
    (_[(_.BREAK = 2)] = `BREAK`));
})((_ ||= {}));
var _ = function (_) {
  ((this.cause = void 0), (this.cause = _));
};
function _(_) {
  return _ instanceof _;
}
function _(_) {
  switch (_.dependenciesState_) {
    case _.UP_TO_DATE_:
      return !1;
    case _.NOT_TRACKING_:
    case _.STALE_:
      return !0;
    case _.POSSIBLY_STALE_:
      for (
        var _ = _(!0), _ = _(), _ = _.observing_, _ = _.length, _ = 0;
        _ < _;
        _++
      ) {
        var _ = _[_];
        if (_(_)) {
          if (_.disableErrorBoundaries) _.get();
          else
            try {
              _.get();
            } catch {
              return (_(_), _(_), !0);
            }
          if (_.dependenciesState_ === _.STALE_) return (_(_), _(_), !0);
        }
      }
      return (_(_), _(_), _(_), !1);
  }
}
function _(_, _, _) {
  var _ = _(!0);
  (_(_),
    (_.newObserving_ = Array(_.runId_ === 0 ? 100 : _.observing_.length)),
    (_.unboundDepsCount_ = 0),
    (_.runId_ = ++_.runId));
  var _ = _.trackingDerivation;
  ((_.trackingDerivation = _), _.inBatch++);
  var _;
  if (_.disableErrorBoundaries === !0) _ = _.call(_);
  else
    try {
      _ = _.call(_);
    } catch (_) {
      _ = new _(_);
    }
  return (_.inBatch--, (_.trackingDerivation = _), _(_), _(_), _);
}
function _(_) {
  for (
    var _ = _.observing_,
      _ = (_.observing_ = _.newObserving_),
      _ = _.UP_TO_DATE_,
      _ = 0,
      _ = _.unboundDepsCount_,
      _ = 0;
    _ < _;
    _++
  ) {
    var _ = _[_];
    (_.diffValue === 0 && ((_.diffValue = 1), _ !== _ && (_[_] = _), _++),
      _.dependenciesState_ > _ && (_ = _.dependenciesState_));
  }
  for (_.length = _, _.newObserving_ = null, _ = _.length; _--;) {
    var _ = _[_];
    (_.diffValue === 0 && _(_, _), (_.diffValue = 0));
  }
  for (; _--;) {
    var _ = _[_];
    _.diffValue === 1 && ((_.diffValue = 0), _(_, _));
  }
  _ !== _.UP_TO_DATE_ && ((_.dependenciesState_ = _), _.onBecomeStale_());
}
function _(_) {
  var _ = _.observing_;
  _.observing_ = [];
  for (var _ = _.length; _--;) _(_[_], _);
  _.dependenciesState_ = _.NOT_TRACKING_;
}
function _(_) {
  var _ = _();
  try {
    return _();
  } finally {
    _(_);
  }
}
function _() {
  var _ = _.trackingDerivation;
  return ((_.trackingDerivation = null), _);
}
function _(_) {
  _.trackingDerivation = _;
}
function _(_) {
  var _ = _.allowStateReads;
  return ((_.allowStateReads = _), _);
}
function _(_) {
  _.allowStateReads = _;
}
function _(_) {
  if (_.dependenciesState_ !== _.UP_TO_DATE_) {
    _.dependenciesState_ = _.UP_TO_DATE_;
    for (var _ = _.observing_, _ = _.length; _--;)
      _[_].lowestObserverState_ = _.UP_TO_DATE_;
  }
}
var _ = function () {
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
  _ = !0,
  _ = !1,
  _ = (function () {
    var _ = _();
    return (
      _.__mobxInstanceCount > 0 && !_.__mobxGlobals && (_ = !1),
      _.__mobxGlobals &&
        _.__mobxGlobals.version !== new _().version &&
        (_ = !1),
      _
        ? _.__mobxGlobals
          ? ((_.__mobxInstanceCount += 1),
            _.__mobxGlobals.UNCHANGED || (_.__mobxGlobals.UNCHANGED = {}),
            _.__mobxGlobals)
          : ((_.__mobxInstanceCount = 1), (_.__mobxGlobals = new _()))
        : (setTimeout(function () {
            _ || _(35);
          }, 1),
          new _())
    );
  })();
function _() {
  if (
    ((_.pendingReactions.length || _.inBatch || _.isRunningReactions) && _(36),
    (_ = !0),
    _)
  ) {
    var _ = _();
    (--_.__mobxInstanceCount === 0 && (_.__mobxGlobals = void 0),
      (_ = new _()));
  }
}
function _(_, _) {
  (_.observers_.add(_),
    _.lowestObserverState_ > _.dependenciesState_ &&
      (_.lowestObserverState_ = _.dependenciesState_));
}
function _(_, _) {
  (_.observers_.delete(_), _.observers_.size === 0 && _(_));
}
function _(_) {
  _.isPendingUnobservation === !1 &&
    ((_.isPendingUnobservation = !0), _.pendingUnobservations.push(_));
}
function _() {
  _.inBatch++;
}
function _() {
  if (--_.inBatch === 0) {
    _();
    for (var _ = _.pendingUnobservations, _ = 0; _ < _.length; _++) {
      var _ = _[_];
      ((_.isPendingUnobservation = !1),
        _.observers_.size === 0 &&
          (_.isBeingObserved && ((_.isBeingObserved = !1), _.onBUO()),
          _ instanceof _ && _.suspend_()));
    }
    _.pendingUnobservations = [];
  }
}
function _(_) {
  var _ = _.trackingDerivation;
  return _ === null
    ? (_.observers_.size === 0 && _.inBatch > 0 && _(_), !1)
    : (_.runId_ !== _.lastAccessedBy_ &&
        ((_.lastAccessedBy_ = _.runId_),
        (_.newObserving_[_.unboundDepsCount_++] = _),
        !_.isBeingObserved &&
          _.trackingContext &&
          ((_.isBeingObserved = !0), _.onBO())),
      _.isBeingObserved);
}
function _(_) {
  _.lowestObserverState_ !== _.STALE_ &&
    ((_.lowestObserverState_ = _.STALE_),
    _.observers_.forEach(function (_) {
      (_.dependenciesState_ === _.UP_TO_DATE_ && _.onBecomeStale_(),
        (_.dependenciesState_ = _.STALE_));
    }));
}
function _(_) {
  _.lowestObserverState_ !== _.STALE_ &&
    ((_.lowestObserverState_ = _.STALE_),
    _.observers_.forEach(function (_) {
      _.dependenciesState_ === _.POSSIBLY_STALE_
        ? (_.dependenciesState_ = _.STALE_)
        : _.dependenciesState_ === _.UP_TO_DATE_ &&
          (_.lowestObserverState_ = _.UP_TO_DATE_);
    }));
}
function _(_) {
  _.lowestObserverState_ === _.UP_TO_DATE_ &&
    ((_.lowestObserverState_ = _.POSSIBLY_STALE_),
    _.observers_.forEach(function (_) {
      _.dependenciesState_ === _.UP_TO_DATE_ &&
        ((_.dependenciesState_ = _.POSSIBLY_STALE_), _.onBecomeStale_());
    }));
}
var _ = (function () {
  function _(_, _, _, _) {
    (_ === void 0 && (_ = `Reaction`),
      (this.name_ = void 0),
      (this.onInvalidate_ = void 0),
      (this.errorHandler_ = void 0),
      (this.requiresObservable_ = void 0),
      (this.observing_ = []),
      (this.newObserving_ = []),
      (this.dependenciesState_ = _.NOT_TRACKING_),
      (this.runId_ = 0),
      (this.unboundDepsCount_ = 0),
      (this.flags_ = 0),
      (this.isTracing_ = _.NONE),
      (this.name_ = _),
      (this.onInvalidate_ = _),
      (this.errorHandler_ = _),
      (this.requiresObservable_ = _));
  }
  var _ = _.prototype;
  return (
    (_.onBecomeStale_ = function () {
      this.schedule_();
    }),
    (_.schedule_ = function () {
      this.isScheduled ||
        ((this.isScheduled = !0), _.pendingReactions.push(this), _());
    }),
    (_.runReaction_ = function () {
      if (!this.isDisposed) {
        (_(), (this.isScheduled = !1));
        var _ = _.trackingContext;
        if (((_.trackingContext = this), _(this))) {
          this.isTrackPending = !0;
          try {
            this.onInvalidate_();
          } catch (_) {
            this.reportExceptionInDerivation_(_);
          }
        }
        ((_.trackingContext = _), _());
      }
    }),
    (_.track = function (_) {
      if (!this.isDisposed) {
        (_(), (this.isRunning = !0));
        var _ = _.trackingContext;
        _.trackingContext = this;
        var _ = _(this, _, void 0);
        ((_.trackingContext = _),
          (this.isRunning = !1),
          (this.isTrackPending = !1),
          this.isDisposed && _(this),
          _(_) && this.reportExceptionInDerivation_(_.cause),
          _());
      }
    }),
    (_.reportExceptionInDerivation_ = function (_) {
      var _ = this;
      if (this.errorHandler_) this.errorHandler_(_, this);
      else {
        if (_.disableErrorBoundaries) throw _;
        var _ = `[mobx] uncaught error in '` + this + `'`;
        (_.suppressReactionErrors || console.error(_, _),
          _.globalReactionErrorHandlers.forEach(function (_) {
            return _(_, _);
          }));
      }
    }),
    (_.dispose = function () {
      this.isDisposed ||
        ((this.isDisposed = !0), this.isRunning || (_(), _(this), _()));
    }),
    (_.getDisposer_ = function (_) {
      var _ = this,
        _ = function _() {
          (_.dispose(),
            _ == null ||
              _.removeEventListener == null ||
              _.removeEventListener(`abort`, _));
        };
      return (
        _ == null ||
          _.addEventListener == null ||
          _.addEventListener(`abort`, _),
        (_[_] = this),
        `dispose` in Symbol &&
          typeof Symbol.dispose == `symbol` &&
          (_[Symbol.dispose] = _),
        _
      );
    }),
    (_.toString = function () {
      return `Reaction[` + this.name_ + `]`;
    }),
    (_.trace = function (_) {
      _ === void 0 && (_ = !1);
    }),
    _(_, [
      {
        key: `isDisposed`,
        get: function () {
          return _(this.flags_, _.isDisposedMask_);
        },
        set: function (_) {
          this.flags_ = _(this.flags_, _.isDisposedMask_, _);
        },
      },
      {
        key: `isScheduled`,
        get: function () {
          return _(this.flags_, _.isScheduledMask_);
        },
        set: function (_) {
          this.flags_ = _(this.flags_, _.isScheduledMask_, _);
        },
      },
      {
        key: `isTrackPending`,
        get: function () {
          return _(this.flags_, _.isTrackPendingMask_);
        },
        set: function (_) {
          this.flags_ = _(this.flags_, _.isTrackPendingMask_, _);
        },
      },
      {
        key: `isRunning`,
        get: function () {
          return _(this.flags_, _.isRunningMask_);
        },
        set: function (_) {
          this.flags_ = _(this.flags_, _.isRunningMask_, _);
        },
      },
      {
        key: `diffValue`,
        get: function () {
          return +!!_(this.flags_, _.diffValueMask_);
        },
        set: function (_) {
          this.flags_ = _(this.flags_, _.diffValueMask_, _ === 1);
        },
      },
    ])
  );
})();
((_.isDisposedMask_ = 1),
  (_.isScheduledMask_ = 2),
  (_.isTrackPendingMask_ = 4),
  (_.isRunningMask_ = 8),
  (_.diffValueMask_ = 16));
var _ = 100,
  _ = function (_) {
    return _();
  };
function _() {
  _.inBatch > 0 || _.isRunningReactions || _(_);
}
function _() {
  _.isRunningReactions = !0;
  for (var _ = _.pendingReactions, _ = 0; _.length > 0;) {
    ++_ === _ &&
      (console.error(`[mobx] cycle in reaction: ` + _[0]), _.splice(0));
    for (var _ = _.splice(0), _ = 0, _ = _.length; _ < _; _++)
      _[_].runReaction_();
  }
  _.isRunningReactions = !1;
}
var _ = _(`Reaction`, _);
function _(_) {
  var _ = _;
  _ = function (_) {
    return _(function () {
      return _(_);
    });
  };
}
function _() {
  return !1;
}
function _(_) {
  return (
    console.warn(`[mobx.spy] Is a no-op in production builds`), function () {}
  );
}
var _ = `action`,
  _ = `action.bound`,
  _ = `autoAction`,
  _ = `autoAction.bound`,
  _ = `<unnamed action>`,
  _ = _(_),
  _ = _(_, {
    bound: !0,
  }),
  _ = _(_, {
    autoAction: !0,
  }),
  _ = _(_, {
    autoAction: !0,
    bound: !0,
  });
function _(_) {
  return function (_, _) {
    if (_(_)) return _(_.name || _, _, _);
    if (_(_)) return _(_, _, _);
    if (_(_)) return (_ ? _ : _).decorate_20223_(_, _);
    if (_(_)) return _(_, _, _ ? _ : _);
    if (_(_))
      return _(
        _(_ ? _ : _, {
          name: _,
          autoAction: _,
        }),
      );
  };
}
var _ = _(!1);
Object.assign(_, _);
var _ = _(!0);
(Object.assign(_, _), (_.bound = _(_)), (_.bound = _(_)));
function _(_) {
  return _(_) && _.isMobxAction === !0;
}
function _(_, _) {
  var _;
  _ === void 0 && (_ = _);
  var _ = _?.name ?? `Autorun`,
    _ = !_.scheduler && !_.delay,
    _;
  if (_)
    _ = new _(
      _,
      function () {
        this.track(_);
      },
      _.onError,
      _.requiresObservable,
    );
  else {
    var _ = _(_),
      _ = !1;
    _ = new _(
      _,
      function () {
        _ ||
          ((_ = !0),
          _(function () {
            ((_ = !1), _.isDisposed || _.track(_));
          }));
      },
      _.onError,
      _.requiresObservable,
    );
  }
  function _() {
    _(_);
  }
  return (
    ((_ = _) != null && (_ = _.signal) != null && _.aborted) || _.schedule_(),
    _.getDisposer_(_?.signal)
  );
}
var _ = function (_) {
  return _();
};
function _(_) {
  return _.scheduler
    ? _.scheduler
    : _.delay
      ? function (_) {
          return setTimeout(_, _.delay);
        }
      : _;
}
var _ = `onBO`,
  _ = `onBUO`;
function _(_, _, _) {
  return _(_, _, _, _);
}
function _(_, _, _) {
  return _(_, _, _, _);
}
function _(_, _, _, _) {
  var _ = typeof _ == `function` ? _(_, _) : _(_),
    _ = _(_) ? _ : _,
    _ = _ + `L`;
  return (
    _[_] ? _[_].add(_) : (_[_] = new Set([_])),
    function () {
      var _ = _[_];
      _ && (_.delete(_), _.size === 0 && delete _[_]);
    }
  );
}
var _ = `never`,
  _ = `always`,
  _ = `observed`;
function _(_) {
  _.isolateGlobalState === !0 && _();
  var _ = _.useProxies,
    _ = _.enforceActions;
  if (
    (_ !== void 0 &&
      (_.useProxies = _ === _ || (_ !== _ && typeof Proxy < `u`)),
    _ === `ifavailable` && (_.verifyProxies = !0),
    _ !== void 0)
  ) {
    var _ = _ === _ ? _ : _ === _;
    ((_.enforceActions = _), (_.allowStateChanges = _ !== !0 && _ !== _));
  }
  ([
    `computedRequiresReaction`,
    `reactionRequiresObservable`,
    `observableRequiresReaction`,
    `disableErrorBoundaries`,
    `safeDescriptors`,
  ].forEach(function (_) {
    _ in _ && (_[_] = !!_[_]);
  }),
    (_.allowStateReads = !_.observableRequiresReaction),
    _.reactionScheduler && _(_.reactionScheduler));
}
function _(_, _, _, _) {
  var _ = _(_);
  return (
    _(function () {
      var _ = _(_, _)[_];
      _(_).forEach(function (_) {
        _.extend_(_, _[_], _ && _ in _ ? _[_] : !0);
      });
    }),
    _
  );
}
function _(_, _) {
  return _(_(_, _));
}
function _(_) {
  var _ = {
    name: _.name_,
  };
  return (
    _.observing_ &&
      _.observing_.length > 0 &&
      (_.dependencies = _(_.observing_).map(_)),
    _
  );
}
function _(_) {
  return Array.from(new Set(_));
}
var _ = 0;
function _() {
  this.message = `FLOW_CANCELLED`;
}
_.prototype = Object.create(Error.prototype);
var _ = _(`flow`),
  _ = _(`flow.bound`, {
    bound: !0,
  }),
  _ = Object.assign(function (_, _) {
    if (_(_)) return _.decorate_20223_(_, _);
    if (_(_)) return _(_, _, _);
    var _ = _,
      _ = _.name || `<unnamed flow>`,
      _ = function () {
        var _ = this,
          _ = arguments,
          _ = ++_,
          _ = _(_ + ` - runid: ` + _ + ` - init`, _).apply(_, _),
          _,
          _ = void 0,
          _ = new Promise(function (_, _) {
            var _ = 0;
            _ = _;
            function _(_) {
              _ = void 0;
              var _;
              try {
                _ = _(_ + ` - runid: ` + _ + ` - yield ` + _++, _.next).call(
                  _,
                  _,
                );
              } catch (_) {
                return _(_);
              }
              _(_);
            }
            function _(_) {
              _ = void 0;
              var _;
              try {
                _ = _(_ + ` - runid: ` + _ + ` - yield ` + _++, _.throw).call(
                  _,
                  _,
                );
              } catch (_) {
                return _(_);
              }
              _(_);
            }
            function _(_) {
              if (_(_?.then)) _.then(_, _);
              else
                return _.done
                  ? _(_.value)
                  : ((_ = Promise.resolve(_.value)), _.then(_, _));
            }
            _(void 0);
          });
        return (
          (_.cancel = _(_ + ` - runid: ` + _ + ` - cancel`, function () {
            try {
              _ && _(_);
              var _ = _.return(void 0),
                _ = Promise.resolve(_.value);
              (_.then(_, _), _(_), _(new _()));
            } catch (_) {
              _(_);
            }
          })),
          _
        );
      };
    return ((_.isMobXFlow = !0), _);
  }, _);
_.bound = _(_);
function _(_) {
  _(_.cancel) && _.cancel();
}
function _(_) {
  return _?.isMobXFlow === !0;
}
function _(_, _) {
  return _
    ? _ === void 0
      ? _(_) || !!_[_] || _(_) || _(_) || _(_)
      : _(_)
        ? _[_].values_.has(_)
        : !1
    : !1;
}
function _(_) {
  return _(_);
}
function _(_, _) {
  (_ === void 0 && (_ = void 0), _());
  try {
    return _.apply(_);
  } finally {
    _();
  }
}
function _(_) {
  return _[_];
}
var _ = {
  has: function (_, _) {
    return _(_).has_(_);
  },
  get: function (_, _) {
    return _(_).get_(_);
  },
  set: function (_, _, _) {
    return _(_) ? (_(_).set_(_, _, !0) ?? !0) : !1;
  },
  deleteProperty: function (_, _) {
    return _(_) ? (_(_).delete_(_, !0) ?? !0) : !1;
  },
  defineProperty: function (_, _, _) {
    return _(_).defineProperty_(_, _) ?? !0;
  },
  ownKeys: function (_) {
    return _(_).ownKeys_();
  },
  preventExtensions: function (_) {
    _(13);
  },
};
function _(_, _) {
  var _;
  return (
    _(), (_ = _(_, _)), (_ = _[_]).proxy_ ?? (_.proxy_ = new Proxy(_, _))
  );
}
function _(_) {
  return _.interceptors_ !== void 0 && _.interceptors_.length > 0;
}
function _(_, _) {
  var _ = (_.interceptors_ ||= []);
  return (
    _.push(_),
    _(function () {
      var _ = _.indexOf(_);
      _ !== -1 && _.splice(_, 1);
    })
  );
}
function _(_, _) {
  var _ = _();
  try {
    for (
      var _ = [].concat(_.interceptors_ || []), _ = 0, _ = _.length;
      _ < _ && ((_ = _[_](_)), _ && !_.type && _(14), _);
      _++
    );
    return _;
  } finally {
    _(_);
  }
}
function _(_) {
  return _.changeListeners_ !== void 0 && _.changeListeners_.length > 0;
}
function _(_, _) {
  var _ = (_.changeListeners_ ||= []);
  return (
    _.push(_),
    _(function () {
      var _ = _.indexOf(_);
      _ !== -1 && _.splice(_, 1);
    })
  );
}
function _(_, _) {
  var _ = _(),
    _ = _.changeListeners_;
  if (_) {
    _ = _.slice();
    for (var _ = 0, _ = _.length; _ < _; _++) _[_](_);
    _(_);
  }
}
function _(_, _, _) {
  return (
    _(function () {
      var _ = _(_, _)[_];
      ((_ ??= _(_)),
        _(_).forEach(function (_) {
          return _.make_(_, _[_]);
        }));
    }),
    _
  );
}
var _ = `splice`,
  _ = `update`,
  _ = 1e4,
  _ = {
    get: function (_, _) {
      var _ = _[_];
      return _ === _
        ? _
        : _ === `length`
          ? _.getArrayLength_()
          : typeof _ == `string` && !isNaN(_)
            ? _.get_(parseInt(_))
            : _(_, _)
              ? _[_]
              : _[_];
    },
    set: function (_, _, _) {
      var _ = _[_];
      return (
        _ === `length` && _.setArrayLength_(_),
        typeof _ == `symbol` || isNaN(_) ? (_[_] = _) : _.set_(parseInt(_), _),
        !0
      );
    },
    preventExtensions: function () {
      _(15);
    },
  },
  _ = (function () {
    function _(_, _, _, _) {
      (_ === void 0 && (_ = `ObservableArray`),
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
        (this.owned_ = _),
        (this.legacyMode_ = _),
        (this.atom_ = new _(_)),
        (this.enhancer_ = function (_, _) {
          return _(_, _, `ObservableArray[..]`);
        }));
    }
    var _ = _.prototype;
    return (
      (_.dehanceValue_ = function (_) {
        return this.dehancer === void 0 ? _ : this.dehancer(_);
      }),
      (_.dehanceValues_ = function (_) {
        return this.dehancer !== void 0 && _.length > 0
          ? _.map(this.dehancer)
          : _;
      }),
      (_.intercept_ = function (_) {
        return _(this, _);
      }),
      (_.observe_ = function (_, _) {
        return (
          _ === void 0 && (_ = !1),
          _ &&
            _({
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
          _(this, _)
        );
      }),
      (_.getArrayLength_ = function () {
        return (this.atom_.reportObserved(), this.values_.length);
      }),
      (_.setArrayLength_ = function (_) {
        (typeof _ != `number` || isNaN(_) || _ < 0) && _(`Out of range: ` + _);
        var _ = this.values_.length;
        if (_ !== _) {
          if (_ > _) {
            for (var _ = Array(_ - _), _ = 0; _ < _ - _; _++) _[_] = void 0;
            this.spliceWithArray_(_, 0, _);
          } else this.spliceWithArray_(_, _ - _);
        }
      }),
      (_.updateArrayLength_ = function (_, _) {
        (_ !== this.lastKnownLength_ && _(16),
          (this.lastKnownLength_ += _),
          this.legacyMode_ && _ > 0 && _(_ + _ + 1));
      }),
      (_.spliceWithArray_ = function (_, _, _) {
        var _ = this;
        this.atom_;
        var _ = this.values_.length;
        if (
          (_ === void 0
            ? (_ = 0)
            : _ > _
              ? (_ = _)
              : _ < 0 && (_ = Math.max(0, _ + _)),
          (_ =
            arguments.length === 1
              ? _ - _
              : _ == null
                ? 0
                : Math.max(0, Math.min(_, _ - _))),
          _ === void 0 && (_ = _),
          _(this))
        ) {
          var _ = _(this, {
            object: this.proxy_,
            type: _,
            index: _,
            removedCount: _,
            added: _,
          });
          if (!_) return _;
          ((_ = _.removedCount), (_ = _.added));
        }
        if (
          ((_ =
            _.length === 0
              ? _
              : _.map(function (_) {
                  return _.enhancer_(_, void 0);
                })),
          this.legacyMode_)
        ) {
          var _ = _.length - _;
          this.updateArrayLength_(_, _);
        }
        var _ = this.spliceItemsIntoValues_(_, _, _);
        return (
          (_ !== 0 || _.length !== 0) && this.notifyArraySplice_(_, _, _),
          this.dehanceValues_(_)
        );
      }),
      (_.spliceItemsIntoValues_ = function (_, _, _) {
        if (_.length < _) {
          var _;
          return (_ = this.values_).splice.apply(_, [_, _].concat(_));
        }
        var _ = this.values_.slice(_, _ + _),
          _ = this.values_.slice(_ + _);
        this.values_.length += _.length - _;
        for (var _ = 0; _ < _.length; _++) this.values_[_ + _] = _[_];
        for (var _ = 0; _ < _.length; _++)
          this.values_[_ + _.length + _] = _[_];
        return _;
      }),
      (_.notifyArrayChildUpdate_ = function (_, _, _) {
        var _ = !this.owned_ && _(),
          _ = _(this),
          _ =
            _ || _
              ? {
                  observableKind: `array`,
                  object: this.proxy_,
                  type: _,
                  debugObjectName: this.atom_.name_,
                  index: _,
                  newValue: _,
                  oldValue: _,
                }
              : null;
        (this.atom_.reportChanged(), _ && _(this, _));
      }),
      (_.notifyArraySplice_ = function (_, _, _) {
        var _ = !this.owned_ && _(),
          _ = _(this),
          _ =
            _ || _
              ? {
                  observableKind: `array`,
                  object: this.proxy_,
                  debugObjectName: this.atom_.name_,
                  type: _,
                  index: _,
                  removed: _,
                  added: _,
                  removedCount: _.length,
                  addedCount: _.length,
                }
              : null;
        (this.atom_.reportChanged(), _ && _(this, _));
      }),
      (_.get_ = function (_) {
        if (this.legacyMode_ && _ >= this.values_.length)
          console.warn(`[mobx] Out of bounds read: ` + _);
        else
          return (
            this.atom_.reportObserved(), this.dehanceValue_(this.values_[_])
          );
      }),
      (_.set_ = function (_, _) {
        var _ = this.values_;
        if (
          (this.legacyMode_ && _ > _.length && _(17, _, _.length), _ < _.length)
        ) {
          this.atom_;
          var _ = _[_];
          if (_(this)) {
            var _ = _(this, {
              type: _,
              object: this.proxy_,
              index: _,
              newValue: _,
            });
            if (!_) return;
            _ = _.newValue;
          }
          ((_ = this.enhancer_(_, _)),
            _ !== _ && ((_[_] = _), this.notifyArrayChildUpdate_(_, _, _)));
        } else {
          for (var _ = Array(_ + 1 - _.length), _ = 0; _ < _.length - 1; _++)
            _[_] = void 0;
          ((_[_.length - 1] = _), this.spliceWithArray_(_.length, 0, _));
        }
      }),
      _
    );
  })();
function _(_, _, _, _) {
  return (
    _ === void 0 && (_ = `ObservableArray`),
    _ === void 0 && (_ = !1),
    _(),
    _(function () {
      var _ = new _(_, _, _, !1);
      _(_.values_, _, _);
      var _ = new Proxy(_.values_, _);
      return ((_.proxy_ = _), _ && _.length && _.spliceWithArray_(0, 0, _), _);
    })
  );
}
var _ = {
  clear: function () {
    return this.splice(0);
  },
  replace: function (_) {
    var _ = this[_];
    return _.spliceWithArray_(0, _.values_.length, _);
  },
  toJSON: function () {
    return this.slice();
  },
  splice: function (_, _) {
    var _ = [...arguments].slice(2),
      _ = this[_];
    switch (arguments.length) {
      case 0:
        return [];
      case 1:
        return _.spliceWithArray_(_);
      case 2:
        return _.spliceWithArray_(_, _);
    }
    return _.spliceWithArray_(_, _, _);
  },
  spliceWithArray: function (_, _, _) {
    return this[_].spliceWithArray_(_, _, _);
  },
  push: function () {
    var _ = this[_],
      _ = [...arguments];
    return (_.spliceWithArray_(_.values_.length, 0, _), _.values_.length);
  },
  pop: function () {
    return this.splice(Math.max(this[_].values_.length - 1, 0), 1)[0];
  },
  shift: function () {
    return this.splice(0, 1)[0];
  },
  unshift: function () {
    var _ = this[_],
      _ = [...arguments];
    return (_.spliceWithArray_(0, 0, _), _.values_.length);
  },
  reverse: function () {
    return (
      _.trackingDerivation && _(37, `reverse`),
      this.replace(this.slice().reverse()),
      this
    );
  },
  sort: function () {
    _.trackingDerivation && _(37, `sort`);
    var _ = this.slice();
    return (_.sort.apply(_, arguments), this.replace(_), this);
  },
  remove: function (_) {
    var _ = this[_],
      _ = _.dehanceValues_(_.values_).indexOf(_);
    return _ > -1 && (this.splice(_, 1), !0);
  },
};
(_(`at`, _),
  _(`concat`, _),
  _(`flat`, _),
  _(`includes`, _),
  _(`indexOf`, _),
  _(`join`, _),
  _(`lastIndexOf`, _),
  _(`slice`, _),
  _(`toString`, _),
  _(`toLocaleString`, _),
  _(`toSorted`, _),
  _(`toSpliced`, _),
  _(`with`, _),
  _(`every`, _),
  _(`filter`, _),
  _(`find`, _),
  _(`findIndex`, _),
  _(`findLast`, _),
  _(`findLastIndex`, _),
  _(`flatMap`, _),
  _(`forEach`, _),
  _(`map`, _),
  _(`some`, _),
  _(`toReversed`, _),
  _(`reduce`, _),
  _(`reduceRight`, _));
function _(_, _) {
  typeof Array.prototype[_] == `function` && (_[_] = _(_));
}
function _(_) {
  return function () {
    var _ = this[_];
    _.atom_.reportObserved();
    var _ = _.dehanceValues_(_.values_);
    return _[_].apply(_, arguments);
  };
}
function _(_) {
  return function (_, _) {
    var _ = this,
      _ = this[_];
    return (
      _.atom_.reportObserved(),
      _.dehanceValues_(_.values_)[_](function (_, _) {
        return _.call(_, _, _, _);
      })
    );
  };
}
function _(_) {
  return function () {
    var _ = this,
      _ = this[_];
    _.atom_.reportObserved();
    var _ = _.dehanceValues_(_.values_),
      _ = arguments[0];
    return (
      (arguments[0] = function (_, _, _) {
        return _(_, _, _, _);
      }),
      _[_].apply(_, arguments)
    );
  };
}
var _ = _(`ObservableArrayAdministration`, _);
function _(_) {
  return _(_) && _(_[_]);
}
var _ = {},
  _ = `add`,
  _ = `delete`,
  _ = (function () {
    function _(_, _, _) {
      var _ = this;
      (_ === void 0 && (_ = _),
        _ === void 0 && (_ = `ObservableMap`),
        (this.enhancer_ = void 0),
        (this.name_ = void 0),
        (this[_] = _),
        (this.data_ = void 0),
        (this.hasMap_ = void 0),
        (this.keysAtom_ = void 0),
        (this.interceptors_ = void 0),
        (this.changeListeners_ = void 0),
        (this.dehancer = void 0),
        (this.enhancer_ = _),
        (this.name_ = _),
        _(Map) || _(18),
        _(function () {
          ((_.keysAtom_ = _(`ObservableMap.keys()`)),
            (_.data_ = new Map()),
            (_.hasMap_ = new Map()),
            _ && _.merge(_));
        }));
    }
    var _ = _.prototype;
    return (
      (_.has_ = function (_) {
        return this.data_.has(_);
      }),
      (_.has = function (_) {
        var _ = this;
        if (!_.trackingDerivation) return this.has_(_);
        var _ = this.hasMap_.get(_);
        if (!_) {
          var _ = (_ = new _(this.has_(_), _, `ObservableMap.key?`, !1));
          (this.hasMap_.set(_, _),
            _(_, function () {
              return _.hasMap_.delete(_);
            }));
        }
        return _.get();
      }),
      (_.set = function (_, _) {
        var _ = this.has_(_);
        if (_(this)) {
          var _ = _(this, {
            type: _ ? _ : _,
            object: this,
            newValue: _,
            name: _,
          });
          if (!_) return this;
          _ = _.newValue;
        }
        return (_ ? this.updateValue_(_, _) : this.addValue_(_, _), this);
      }),
      (_.delete = function (_) {
        var _ = this;
        if (
          (this.keysAtom_,
          _(this) &&
            !_(this, {
              type: _,
              object: this,
              name: _,
            }))
        )
          return !1;
        if (this.has_(_)) {
          var _ = _(),
            _ = _(this),
            _ =
              _ || _
                ? {
                    observableKind: `map`,
                    debugObjectName: this.name_,
                    type: _,
                    object: this,
                    oldValue: this.data_.get(_).value_,
                    name: _,
                  }
                : null;
          return (
            _(function () {
              var _;
              (_.keysAtom_.reportChanged(),
                (_ = _.hasMap_.get(_)) == null || _.setNewValue_(!1),
                _.data_.get(_).setNewValue_(void 0),
                _.data_.delete(_));
            }),
            _ && _(this, _),
            !0
          );
        }
        return !1;
      }),
      (_.updateValue_ = function (_, _) {
        var _ = this.data_.get(_);
        if (((_ = _.prepareNewValue_(_)), _ !== _.UNCHANGED)) {
          var _ = _(),
            _ = _(this),
            _ =
              _ || _
                ? {
                    observableKind: `map`,
                    debugObjectName: this.name_,
                    type: _,
                    object: this,
                    oldValue: _.value_,
                    name: _,
                    newValue: _,
                  }
                : null;
          (_.setNewValue_(_), _ && _(this, _));
        }
      }),
      (_.addValue_ = function (_, _) {
        var _ = this;
        (this.keysAtom_,
          _(function () {
            var _,
              _ = new _(_, _.enhancer_, `ObservableMap.key`, !1);
            (_.data_.set(_, _),
              (_ = _.value_),
              (_ = _.hasMap_.get(_)) == null || _.setNewValue_(!0),
              _.keysAtom_.reportChanged());
          }));
        var _ = _(),
          _ = _(this),
          _ =
            _ || _
              ? {
                  observableKind: `map`,
                  debugObjectName: this.name_,
                  type: _,
                  object: this,
                  name: _,
                  newValue: _,
                }
              : null;
        _ && _(this, _);
      }),
      (_.get = function (_) {
        return this.has(_)
          ? this.dehanceValue_(this.data_.get(_).get())
          : this.dehanceValue_(void 0);
      }),
      (_.dehanceValue_ = function (_) {
        return this.dehancer === void 0 ? _ : this.dehancer(_);
      }),
      (_.keys = function () {
        return (this.keysAtom_.reportObserved(), this.data_.keys());
      }),
      (_.values = function () {
        var _ = this,
          _ = this.keys();
        return _({
          next: function () {
            var _ = _.next(),
              _ = _.done,
              _ = _.value;
            return {
              done: _,
              value: _ ? void 0 : _.get(_),
            };
          },
        });
      }),
      (_.entries = function () {
        var _ = this,
          _ = this.keys();
        return _({
          next: function () {
            var _ = _.next(),
              _ = _.done,
              _ = _.value;
            return {
              done: _,
              value: _ ? void 0 : [_, _.get(_)],
            };
          },
        });
      }),
      (_[Symbol.iterator] = function () {
        return this.entries();
      }),
      (_.forEach = function (_, _) {
        for (var _ = _(this), _; !(_ = _()).done;) {
          var _ = _.value,
            _ = _[0],
            _ = _[1];
          _.call(_, _, _, this);
        }
      }),
      (_.merge = function (_) {
        var _ = this;
        return (
          _(_) && (_ = new Map(_)),
          _(function () {
            _(_)
              ? _(_).forEach(function (_) {
                  return _.set(_, _[_]);
                })
              : Array.isArray(_)
                ? _.forEach(function (_) {
                    var _ = _[0],
                      _ = _[1];
                    return _.set(_, _);
                  })
                : _(_)
                  ? (_(_) || _(19, _),
                    _.forEach(function (_, _) {
                      return _.set(_, _);
                    }))
                  : _ != null && _(20, _);
          }),
          this
        );
      }),
      (_.clear = function () {
        var _ = this;
        _(function () {
          _(function () {
            for (var _ = _(_.keys()), _; !(_ = _()).done;) {
              var _ = _.value;
              _.delete(_);
            }
          });
        });
      }),
      (_.replace = function (_) {
        var _ = this;
        return (
          _(function () {
            for (
              var _ = _(_), _ = new Map(), _ = !1, _ = _(_.data_.keys()), _;
              !(_ = _()).done;
            ) {
              var _ = _.value;
              if (!_.has(_)) {
                if (_.delete(_)) _ = !0;
                else {
                  var _ = _.data_.get(_);
                  _.set(_, _);
                }
              }
            }
            for (var _ = _(_.entries()), _; !(_ = _()).done;) {
              var _ = _.value,
                _ = _[0],
                _ = _[1],
                _ = _.data_.has(_);
              if ((_.set(_, _), _.data_.has(_))) {
                var _ = _.data_.get(_);
                (_.set(_, _), _ || (_ = !0));
              }
            }
            if (!_) {
              if (_.data_.size !== _.size) _.keysAtom_.reportChanged();
              else
                for (
                  var _ = _.data_.keys(),
                    _ = _.keys(),
                    _ = _.next(),
                    _ = _.next();
                  !_.done;
                ) {
                  if (_.value !== _.value) {
                    _.keysAtom_.reportChanged();
                    break;
                  }
                  ((_ = _.next()), (_ = _.next()));
                }
            }
            _.data_ = _;
          }),
          this
        );
      }),
      (_.toString = function () {
        return `[object ObservableMap]`;
      }),
      (_.toJSON = function () {
        return Array.from(this);
      }),
      (_.observe_ = function (_, _) {
        return _(this, _);
      }),
      (_.intercept_ = function (_) {
        return _(this, _);
      }),
      _(_, [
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
  _ = _(`ObservableMap`, _);
function _(_) {
  return ((_[Symbol.toStringTag] = `MapIterator`), _(_));
}
function _(_) {
  if (_(_) || _(_)) return _;
  if (Array.isArray(_)) return new Map(_);
  if (_(_)) {
    var _ = new Map();
    for (var _ in _) _.set(_, _[_]);
    return _;
  }
  return _(21, _);
}
var _ = {},
  _ = (function () {
    function _(_, _, _) {
      var _ = this;
      (_ === void 0 && (_ = _),
        _ === void 0 && (_ = `ObservableSet`),
        (this.name_ = void 0),
        (this[_] = _),
        (this.data_ = new Set()),
        (this.atom_ = void 0),
        (this.changeListeners_ = void 0),
        (this.interceptors_ = void 0),
        (this.dehancer = void 0),
        (this.enhancer_ = void 0),
        (this.name_ = _),
        _(Set) || _(22),
        (this.enhancer_ = function (_, _) {
          return _(_, _, _);
        }),
        _(function () {
          ((_.atom_ = _(_.name_)), _ && _.replace(_));
        }));
    }
    var _ = _.prototype;
    return (
      (_.dehanceValue_ = function (_) {
        return this.dehancer === void 0 ? _ : this.dehancer(_);
      }),
      (_.clear = function () {
        var _ = this;
        _(function () {
          _(function () {
            for (var _ = _(_.data_.values()), _; !(_ = _()).done;) {
              var _ = _.value;
              _.delete(_);
            }
          });
        });
      }),
      (_.forEach = function (_, _) {
        for (var _ = _(this), _; !(_ = _()).done;) {
          var _ = _.value;
          _.call(_, _, _, this);
        }
      }),
      (_.add = function (_) {
        var _ = this;
        if ((this.atom_, _(this))) {
          var _ = _(this, {
            type: _,
            object: this,
            newValue: _,
          });
          if (!_) return this;
          _ = _.newValue;
        }
        if (!this.has(_)) {
          _(function () {
            (_.data_.add(_.enhancer_(_, void 0)), _.atom_.reportChanged());
          });
          var _ = _(this),
            _ = _
              ? {
                  observableKind: `set`,
                  debugObjectName: this.name_,
                  type: _,
                  object: this,
                  newValue: _,
                }
              : null;
          _ && _(this, _);
        }
        return this;
      }),
      (_.delete = function (_) {
        var _ = this;
        if (
          _(this) &&
          !_(this, {
            type: _,
            object: this,
            oldValue: _,
          })
        )
          return !1;
        if (this.has(_)) {
          var _ = _(this),
            _ = _
              ? {
                  observableKind: `set`,
                  debugObjectName: this.name_,
                  type: _,
                  object: this,
                  oldValue: _,
                }
              : null;
          return (
            _(function () {
              (_.atom_.reportChanged(), _.data_.delete(_));
            }),
            _ && _(this, _),
            !0
          );
        }
        return !1;
      }),
      (_.has = function (_) {
        return (
          this.atom_.reportObserved(), this.data_.has(this.dehanceValue_(_))
        );
      }),
      (_.entries = function () {
        var _ = this.values();
        return _({
          next: function () {
            var _ = _.next(),
              _ = _.value,
              _ = _.done;
            return _
              ? {
                  value: void 0,
                  done: _,
                }
              : {
                  value: [_, _],
                  done: _,
                };
          },
        });
      }),
      (_.keys = function () {
        return this.values();
      }),
      (_.values = function () {
        this.atom_.reportObserved();
        var _ = this,
          _ = this.data_.values();
        return _({
          next: function () {
            var _ = _.next(),
              _ = _.value,
              _ = _.done;
            return _
              ? {
                  value: void 0,
                  done: _,
                }
              : {
                  value: _.dehanceValue_(_),
                  done: _,
                };
          },
        });
      }),
      (_.intersection = function (_) {
        return _(_) && !_(_)
          ? _.intersection(this)
          : new Set(this).intersection(_);
      }),
      (_.union = function (_) {
        return _(_) && !_(_) ? _.union(this) : new Set(this).union(_);
      }),
      (_.difference = function (_) {
        return new Set(this).difference(_);
      }),
      (_.symmetricDifference = function (_) {
        return _(_) && !_(_)
          ? _.symmetricDifference(this)
          : new Set(this).symmetricDifference(_);
      }),
      (_.isSubsetOf = function (_) {
        return new Set(this).isSubsetOf(_);
      }),
      (_.isSupersetOf = function (_) {
        return new Set(this).isSupersetOf(_);
      }),
      (_.isDisjointFrom = function (_) {
        return _(_) && !_(_)
          ? _.isDisjointFrom(this)
          : new Set(this).isDisjointFrom(_);
      }),
      (_.replace = function (_) {
        var _ = this;
        return (
          _(_) && (_ = new Set(_)),
          _(function () {
            Array.isArray(_) || _(_)
              ? (_.clear(),
                _.forEach(function (_) {
                  return _.add(_);
                }))
              : _ != null && _(`Cannot initialize set from ` + _);
          }),
          this
        );
      }),
      (_.observe_ = function (_, _) {
        return _(this, _);
      }),
      (_.intercept_ = function (_) {
        return _(this, _);
      }),
      (_.toJSON = function () {
        return Array.from(this);
      }),
      (_.toString = function () {
        return `[object ObservableSet]`;
      }),
      (_[Symbol.iterator] = function () {
        return this.values();
      }),
      _(_, [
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
  _ = _(`ObservableSet`, _);
function _(_) {
  return ((_[Symbol.toStringTag] = `SetIterator`), _(_));
}
var _ = Object.create(null),
  _ = `remove`,
  _ = (function () {
    function _(_, _, _, _) {
      (_ === void 0 && (_ = new Map()),
        _ === void 0 && (_ = _),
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
        (this.target_ = _),
        (this.values_ = _),
        (this.name_ = _),
        (this.defaultAnnotation_ = _),
        (this.keysAtom_ = new _(`ObservableObject.keys`)),
        (this.isPlainObject_ = _(this.target_)));
    }
    var _ = _.prototype;
    return (
      (_.getObservablePropValue_ = function (_) {
        return this.values_.get(_).get();
      }),
      (_.setObservablePropValue_ = function (_, _) {
        var _ = this.values_.get(_);
        if (_ instanceof _) return (_.set(_), !0);
        if (_(this)) {
          var _ = _(this, {
            type: _,
            object: this.proxy_ || this.target_,
            name: _,
            newValue: _,
          });
          if (!_) return null;
          _ = _.newValue;
        }
        if (((_ = _.prepareNewValue_(_)), _ !== _.UNCHANGED)) {
          var _ = _(this),
            _ = _
              ? {
                  type: _,
                  observableKind: `object`,
                  debugObjectName: this.name_,
                  object: this.proxy_ || this.target_,
                  oldValue: _.value_,
                  name: _,
                  newValue: _,
                }
              : null;
          (_.setNewValue_(_), _ && _(this, _));
        }
        return !0;
      }),
      (_.get_ = function (_) {
        return (
          _.trackingDerivation && !_(this.target_, _) && this.has_(_),
          this.target_[_]
        );
      }),
      (_.set_ = function (_, _, _) {
        return (
          _ === void 0 && (_ = !1),
          _(this.target_, _)
            ? this.values_.has(_)
              ? this.setObservablePropValue_(_, _)
              : _
                ? Reflect.set(this.target_, _, _)
                : ((this.target_[_] = _), !0)
            : this.extend_(
                _,
                {
                  value: _,
                  enumerable: !0,
                  writable: !0,
                  configurable: !0,
                },
                this.defaultAnnotation_,
                _,
              )
        );
      }),
      (_.has_ = function (_) {
        if (!_.trackingDerivation) return _ in this.target_;
        this.pendingKeys_ ||= new Map();
        var _ = this.pendingKeys_.get(_);
        return (
          _ ||
            ((_ = new _(_ in this.target_, _, `ObservableObject.key?`, !1)),
            this.pendingKeys_.set(_, _)),
          _.get()
        );
      }),
      (_.make_ = function (_, _) {
        if ((_ === !0 && (_ = this.defaultAnnotation_), _ !== !1)) {
          if (!(_ in this.target_)) {
            var _;
            if ((_ = this.target_[_]) != null && _[_]) return;
            _(1, _.annotationType_, this.name_ + `.` + _.toString());
          }
          for (var _ = this.target_; _ && _ !== _;) {
            var _ = _(_, _);
            if (_) {
              var _ = _.make_(this, _, _, _);
              if (_ === 0) return;
              if (_ === 1) break;
            }
            _ = Object.getPrototypeOf(_);
          }
          _(this, _, _);
        }
      }),
      (_.extend_ = function (_, _, _, _) {
        if (
          (_ === void 0 && (_ = !1),
          _ === !0 && (_ = this.defaultAnnotation_),
          _ === !1)
        )
          return this.defineProperty_(_, _, _);
        var _ = _.extend_(this, _, _, _);
        return (_ && _(this, _, _), _);
      }),
      (_.defineProperty_ = function (_, _, _) {
        (_ === void 0 && (_ = !1), this.keysAtom_);
        try {
          _();
          var _ = this.delete_(_);
          if (!_) return _;
          if (_(this)) {
            var _ = _(this, {
              object: this.proxy_ || this.target_,
              name: _,
              type: _,
              newValue: _.value,
            });
            if (!_) return null;
            var _ = _.newValue;
            _.value !== _ &&
              (_ = _({}, _, {
                value: _,
              }));
          }
          if (_) {
            if (!Reflect.defineProperty(this.target_, _, _)) return !1;
          } else _(this.target_, _, _);
          this.notifyPropertyAddition_(_, _.value);
        } finally {
          _();
        }
        return !0;
      }),
      (_.defineObservableProperty_ = function (_, _, _, _) {
        (_ === void 0 && (_ = !1), this.keysAtom_);
        try {
          _();
          var _ = this.delete_(_);
          if (!_) return _;
          if (_(this)) {
            var _ = _(this, {
              object: this.proxy_ || this.target_,
              name: _,
              type: _,
              newValue: _,
            });
            if (!_) return null;
            _ = _.newValue;
          }
          var _ = _(_),
            _ = {
              configurable: !_.safeDescriptors || this.isPlainObject_,
              enumerable: !0,
              get: _.get,
              set: _.set,
            };
          if (_) {
            if (!Reflect.defineProperty(this.target_, _, _)) return !1;
          } else _(this.target_, _, _);
          var _ = new _(_, _, `ObservableObject.key`, !1);
          (this.values_.set(_, _), this.notifyPropertyAddition_(_, _.value_));
        } finally {
          _();
        }
        return !0;
      }),
      (_.defineComputedProperty_ = function (_, _, _) {
        (_ === void 0 && (_ = !1), this.keysAtom_);
        try {
          _();
          var _ = this.delete_(_);
          if (!_) return _;
          if (
            _(this) &&
            !_(this, {
              object: this.proxy_ || this.target_,
              name: _,
              type: _,
              newValue: void 0,
            })
          )
            return null;
          ((_.name ||= `ObservableObject.key`),
            (_.context = this.proxy_ || this.target_));
          var _ = _(_),
            _ = {
              configurable: !_.safeDescriptors || this.isPlainObject_,
              enumerable: !1,
              get: _.get,
              set: _.set,
            };
          if (_) {
            if (!Reflect.defineProperty(this.target_, _, _)) return !1;
          } else _(this.target_, _, _);
          (this.values_.set(_, new _(_)),
            this.notifyPropertyAddition_(_, void 0));
        } finally {
          _();
        }
        return !0;
      }),
      (_.delete_ = function (_, _) {
        if ((_ === void 0 && (_ = !1), this.keysAtom_, !_(this.target_, _)))
          return !0;
        if (
          _(this) &&
          !_(this, {
            object: this.proxy_ || this.target_,
            name: _,
            type: _,
          })
        )
          return null;
        try {
          var _;
          _();
          var _ = _(this),
            _ = this.values_.get(_),
            _ = void 0;
          if ((!_ && _ && (_ = _(this.target_, _)?.value), _)) {
            if (!Reflect.deleteProperty(this.target_, _)) return !1;
          } else delete this.target_[_];
          if (
            (_ &&
              (this.values_.delete(_), _ instanceof _ && (_ = _.value_), _(_)),
            this.keysAtom_.reportChanged(),
            (_ = this.pendingKeys_) == null ||
              (_ = _.get(_)) == null ||
              _.set(_ in this.target_),
            _)
          ) {
            var _ = {
              type: _,
              observableKind: `object`,
              object: this.proxy_ || this.target_,
              debugObjectName: this.name_,
              oldValue: _,
              name: _,
            };
            _ && _(this, _);
          }
        } finally {
          _();
        }
        return !0;
      }),
      (_.observe_ = function (_, _) {
        return _(this, _);
      }),
      (_.intercept_ = function (_) {
        return _(this, _);
      }),
      (_.notifyPropertyAddition_ = function (_, _) {
        var _,
          _ = _(this);
        if (_) {
          var _ = _
            ? {
                type: _,
                observableKind: `object`,
                debugObjectName: this.name_,
                object: this.proxy_ || this.target_,
                name: _,
                newValue: _,
              }
            : null;
          _ && _(this, _);
        }
        ((_ = this.pendingKeys_) == null || (_ = _.get(_)) == null || _.set(!0),
          this.keysAtom_.reportChanged());
      }),
      (_.ownKeys_ = function () {
        return (this.keysAtom_.reportObserved(), _(this.target_));
      }),
      (_.keys_ = function () {
        return (this.keysAtom_.reportObserved(), Object.keys(this.target_));
      }),
      _
    );
  })();
function _(_, _) {
  if (_(_, _)) return _;
  var _ = _?.name ?? `ObservableObject`;
  return (_(_, _, new _(_, new Map(), String(_), _(_))), _);
}
var _ = _(`ObservableObjectAdministration`, _);
function _(_) {
  return (
    _[_] ||
    (_[_] = {
      get: function () {
        return this[_].getObservablePropValue_(_);
      },
      set: function (_) {
        return this[_].setObservablePropValue_(_, _);
      },
    })
  );
}
function _(_) {
  return _(_) ? _(_[_]) : !1;
}
function _(_, _, _) {
  var _;
  (_ = _.target_[_]) == null || delete _[_];
}
var _ = _(0),
  _ = (function () {
    var _ = !1,
      _ = {};
    return (
      Object.defineProperty(_, "0", {
        set: function () {
          _ = !0;
        },
      }),
      (Object.create(_)[0] = 1),
      _ === !1
    );
  })(),
  _ = 0,
  _ = function () {};
function _(_, _) {
  Object.setPrototypeOf
    ? Object.setPrototypeOf(_.prototype, _)
    : _.prototype.__proto__ === void 0
      ? (_.prototype = _)
      : (_.prototype.__proto__ = _);
}
_(_, Array.prototype);
var _ = (function (_) {
  function _(_, _, _, _) {
    var _;
    return (
      _ === void 0 && (_ = `ObservableArray`),
      _ === void 0 && (_ = !1),
      (_ = _.call(this) || this),
      _(function () {
        var _ = new _(_, _, _, !0);
        ((_.proxy_ = _),
          _(_, _, _),
          _ && _.length && _.spliceWithArray(0, 0, _),
          _ && Object.defineProperty(_, "0", _));
      }),
      _
    );
  }
  _(_, _);
  var _ = _.prototype;
  return (
    (_.concat = function () {
      this[_].atom_.reportObserved();
      var _ = [...arguments];
      return Array.prototype.concat.apply(
        this.slice(),
        _.map(function (_) {
          return _(_) ? _.slice() : _;
        }),
      );
    }),
    (_[Symbol.iterator] = function () {
      var _ = this,
        _ = 0;
      return _({
        next: function () {
          return _ < _.length
            ? {
                value: _[_++],
                done: !1,
              }
            : {
                done: !0,
                value: void 0,
              };
        },
      });
    }),
    _(_, [
      {
        key: `length`,
        get: function () {
          return this[_].getArrayLength_();
        },
        set: function (_) {
          this[_].setArrayLength_(_);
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
})(_);
Object.entries(_).forEach(function (_) {
  var _ = _[0],
    _ = _[1];
  _ !== `concat` && _(_.prototype, _, _);
});
function _(_) {
  return {
    enumerable: !1,
    configurable: !0,
    get: function () {
      return this[_].get_(_);
    },
    set: function (_) {
      this[_].set_(_, _);
    },
  };
}
function _(_) {
  _(_.prototype, `` + _, _(_));
}
function _(_) {
  if (_ > _) {
    for (var _ = _; _ < _ + 100; _++) _(_);
    _ = _;
  }
}
_(1e3);
function _(_, _, _) {
  return new _(_, _, _);
}
function _(_, _) {
  if (typeof _ == `object` && _) {
    if (_(_)) return (_ !== void 0 && _(23), _[_].atom_);
    if (_(_)) return _.atom_;
    if (_(_)) {
      if (_ === void 0) return _.keysAtom_;
      var _ = _.data_.get(_) || _.hasMap_.get(_);
      return (_ || _(25, _, _(_)), _);
    }
    if (_(_)) {
      if (!_) return _(26);
      var _ = _[_].values_.get(_);
      return (_ || _(27, _, _(_)), _);
    }
    if (_(_) || _(_) || _(_)) return _;
  } else if (_(_) && _(_[_])) return _[_];
  _(28);
}
function _(_, _) {
  if ((_ || _(29), _ !== void 0)) return _(_(_, _));
  if (_(_) || _(_) || _(_) || _(_) || _(_)) return _;
  if (_[_]) return _[_];
  _(24, _);
}
function _(_, _) {
  var _;
  if (_ !== void 0) _ = _(_, _);
  else if (_(_)) return _.name;
  else _ = _(_) || _(_) || _(_) ? _(_) : _(_);
  return _.name_;
}
function _(_) {
  var _ = _(),
    _ = _(!0);
  _();
  try {
    return _();
  } finally {
    (_(), _(_), _(_));
  }
}
var _ = _.toString;
function _(_, _, _) {
  return (_ === void 0 && (_ = -1), _(_, _, _));
}
function _(_, _, _, _, _) {
  if (_ === _) return _ !== 0 || 1 / _ == 1 / _;
  if (_ == null || _ == null) return !1;
  if (_ !== _) return _ !== _;
  var _ = typeof _;
  if (_ !== `function` && _ !== `object` && typeof _ != `object`) return !1;
  var _ = _.call(_);
  if (_ !== _.call(_)) return !1;
  switch (_) {
    case `[object RegExp]`:
    case `[object String]`:
      return `` + _ == `` + _;
    case `[object Number]`:
      return +_ == +_ ? (+_ == 0 ? 1 / _ == 1 / _ : +_ == +_) : +_ != +_;
    case `[object Date]`:
    case `[object Boolean]`:
      return +_ == +_;
    case `[object Symbol]`:
      return (
        typeof Symbol < `u` && Symbol.valueOf.call(_) === Symbol.valueOf.call(_)
      );
    case `[object Map]`:
    case `[object Set]`:
      _ >= 0 && _++;
  }
  ((_ = _(_)), (_ = _(_)));
  var _ = _ === `[object Array]`;
  if (!_) {
    if (typeof _ != `object` || typeof _ != `object`) return !1;
    var _ = _.constructor,
      _ = _.constructor;
    if (
      _ !== _ &&
      !(_(_) && _ instanceof _ && _(_) && _ instanceof _) &&
      `constructor` in _ &&
      `constructor` in _
    )
      return !1;
  }
  if (_ === 0) return !1;
  (_ < 0 && (_ = -1), (_ ||= []), (_ ||= []));
  for (var _ = _.length; _--;) if (_[_] === _) return _[_] === _;
  if ((_.push(_), _.push(_), _)) {
    if (((_ = _.length), _ !== _.length)) return !1;
    for (; _--;) if (!_(_[_], _[_], _ - 1, _, _)) return !1;
  } else {
    var _ = Object.keys(_),
      _ = _.length;
    if (Object.keys(_).length !== _) return !1;
    for (var _ = 0; _ < _; _++) {
      var _ = _[_];
      if (!(_(_, _) && _(_[_], _[_], _ - 1, _, _))) return !1;
    }
  }
  return (_.pop(), _.pop(), !0);
}
function _(_) {
  return _(_)
    ? _.slice()
    : _(_) || _(_) || _(_) || _(_)
      ? Array.from(_.entries())
      : _;
}
var _ = _().Iterator?.prototype || {};
function _(_) {
  return ((_[Symbol.iterator] = _), Object.assign(Object.create(_), _));
}
function _() {
  return this;
}
([`Symbol`, `Map`, `Set`].forEach(function (_) {
  _()[_] === void 0 &&
    _(`MobX requires global '` + _ + `' to be available or polyfilled`);
}),
  typeof __MOBX_DEVTOOLS_GLOBAL_HOOK__ == `object` &&
    __MOBX_DEVTOOLS_GLOBAL_HOOK__.injectMobx({
      spy: _,
      extras: {
        getDebugName: _,
      },
      $mobx: _,
    }));
var _ = _(_());
if (!_.useState)
  throw Error(`mobx-react-lite requires React with Hooks support`);
if (!_)
  throw Error(
    `mobx-react-lite@3 requires mobx at least version 6 to be available`,
  );
var _ = _((_) => {
    var _ = _();
    function _(_) {
      var _ = `https://react.dev/errors/` + _;
      if (1 < arguments.length) {
        _ += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var _ = 2; _ < arguments.length; _++)
          _ += `&args[]=` + encodeURIComponent(arguments[_]);
      }
      return (
        `Minified React error #` +
        _ +
        `; visit ` +
        _ +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function _() {}
    var _ = {
        _: {
          _: _,
          _: function () {
            throw Error(_(522));
          },
          _: _,
          _: _,
          _: _,
          _: _,
          _: _,
          _: _,
          _: _,
        },
        _: 0,
        findDOMNode: null,
      },
      _ = Symbol.for(`react.portal`);
    function _(_, _, _) {
      var _ =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: _,
        key: _ == null ? null : `` + _,
        children: _,
        containerInfo: _,
        implementation: _,
      };
    }
    var _ = _.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function _(_, _) {
      if (_ === `font`) return ``;
      if (typeof _ == `string`) return _ === `use-credentials` ? _ : ``;
    }
    ((_.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = _),
      (_.createPortal = function (_, _) {
        var _ =
          2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!_ || (_.nodeType !== 1 && _.nodeType !== 9 && _.nodeType !== 11))
          throw Error(_(299));
        return _(_, _, null, _);
      }),
      (_.flushSync = function (_) {
        var _ = _._,
          _ = _._;
        try {
          if (((_._ = null), (_._ = 2), _)) return _();
        } finally {
          ((_._ = _), (_._ = _), _._._());
        }
      }),
      (_.preconnect = function (_, _) {
        typeof _ == `string` &&
          (_
            ? ((_ = _.crossOrigin),
              (_ =
                typeof _ == `string`
                  ? _ === `use-credentials`
                    ? _
                    : ``
                  : void 0))
            : (_ = null),
          _._._(_, _));
      }),
      (_.prefetchDNS = function (_) {
        typeof _ == `string` && _._._(_);
      }),
      (_.preinit = function (_, _) {
        if (typeof _ == `string` && _ && typeof _._ == `string`) {
          var _ = _._,
            _ = _(_, _.crossOrigin),
            _ = typeof _.integrity == `string` ? _.integrity : void 0,
            _ = typeof _.fetchPriority == `string` ? _.fetchPriority : void 0;
          _ === `style`
            ? _._._(
                _,
                typeof _.precedence == `string` ? _.precedence : void 0,
                {
                  crossOrigin: _,
                  integrity: _,
                  fetchPriority: _,
                },
              )
            : _ === `script` &&
              _._._(_, {
                crossOrigin: _,
                integrity: _,
                fetchPriority: _,
                nonce: typeof _.nonce == `string` ? _.nonce : void 0,
              });
        }
      }),
      (_.preinitModule = function (_, _) {
        if (typeof _ == `string`) {
          if (typeof _ == `object` && _) {
            if (_._ == null || _._ === `script`) {
              var _ = _(_._, _.crossOrigin);
              _._._(_, {
                crossOrigin: _,
                integrity:
                  typeof _.integrity == `string` ? _.integrity : void 0,
                nonce: typeof _.nonce == `string` ? _.nonce : void 0,
              });
            }
          } else _ ?? _._._(_);
        }
      }),
      (_.preload = function (_, _) {
        if (
          typeof _ == `string` &&
          typeof _ == `object` &&
          _ &&
          typeof _._ == `string`
        ) {
          var _ = _._,
            _ = _(_, _.crossOrigin);
          _._._(_, _, {
            crossOrigin: _,
            integrity: typeof _.integrity == `string` ? _.integrity : void 0,
            nonce: typeof _.nonce == `string` ? _.nonce : void 0,
            type: typeof _.type == `string` ? _.type : void 0,
            fetchPriority:
              typeof _.fetchPriority == `string` ? _.fetchPriority : void 0,
            referrerPolicy:
              typeof _.referrerPolicy == `string` ? _.referrerPolicy : void 0,
            imageSrcSet:
              typeof _.imageSrcSet == `string` ? _.imageSrcSet : void 0,
            imageSizes: typeof _.imageSizes == `string` ? _.imageSizes : void 0,
            media: typeof _.media == `string` ? _.media : void 0,
          });
        }
      }),
      (_.preloadModule = function (_, _) {
        if (typeof _ == `string`) {
          if (_) {
            var _ = _(_._, _.crossOrigin);
            _._._(_, {
              _: typeof _._ == `string` && _._ !== `script` ? _._ : void 0,
              crossOrigin: _,
              integrity: typeof _.integrity == `string` ? _.integrity : void 0,
            });
          } else _._._(_);
        }
      }),
      (_.requestFormReset = function (_) {
        _._._(_);
      }),
      (_.unstable_batchedUpdates = function (_, _) {
        return _(_);
      }),
      (_.useFormState = function (_, _, _) {
        return _._.useFormState(_, _, _);
      }),
      (_.useFormStatus = function () {
        return _._.useHostTransitionStatus();
      }),
      (_.version = `19.2.9`));
  }),
  _ = _((_, _) => {
    function _() {
      if (
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` &&
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_);
        } catch (_) {
          console.error(_);
        }
    }
    (_(), (_.exports = _()));
  }),
  _ = _(_());
function _(_) {
  _();
}
function _(_) {
  ((_ ||= _),
    _({
      reactionScheduler: _,
    }));
}
function _(_) {
  return _(_);
}
var _ = !1;
function _() {
  return _;
}
var _ = 1e4,
  _ = 1e4,
  _ = (function () {
    function _(_) {
      var _ = this;
      (Object.defineProperty(this, "finalize", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: _,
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
          value: function (_) {
            (_ === void 0 && (_ = _),
              clearTimeout(_.sweepTimeout),
              (_.sweepTimeout = void 0));
            var _ = Date.now();
            (_.registrations.forEach(function (_, _) {
              _ - _.registeredAt >= _ &&
                (_.finalize(_.value), _.registrations.delete(_));
            }),
              _.registrations.size > 0 && _.scheduleSweep());
          },
        }),
        Object.defineProperty(this, "finalizeAllImmediately", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: function () {
            _.sweep(0);
          },
        }));
    }
    return (
      Object.defineProperty(_.prototype, "register", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (_, _, _) {
          (this.registrations.set(_, {
            value: _,
            registeredAt: Date.now(),
          }),
            this.scheduleSweep());
        },
      }),
      Object.defineProperty(_.prototype, "unregister", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (_) {
          this.registrations.delete(_);
        },
      }),
      Object.defineProperty(_.prototype, "scheduleSweep", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          this.sweepTimeout === void 0 &&
            (this.sweepTimeout = setTimeout(this.sweep, _));
        },
      }),
      _
    );
  })(),
  _ = new (typeof FinalizationRegistry < `u` ? FinalizationRegistry : _)(
    function (_) {
      var _;
      ((_ = _.reaction) == null || _.dispose(), (_.reaction = null));
    },
  ),
  _ = _((_) => {
    var _ = _();
    function _(_, _) {
      return (_ === _ && (_ !== 0 || 1 / _ == 1 / _)) || (_ !== _ && _ !== _);
    }
    var _ = typeof Object._ == `function` ? Object._ : _,
      _ = _.useState,
      _ = _.useEffect,
      _ = _.useLayoutEffect,
      _ = _.useDebugValue;
    function _(_, _) {
      var _ = _(),
        _ = _({
          inst: {
            value: _,
            getSnapshot: _,
          },
        }),
        _ = _[0].inst,
        _ = _[1];
      return (
        _(
          function () {
            ((_.value = _),
              (_.getSnapshot = _),
              _(_) &&
                _({
                  inst: _,
                }));
          },
          [_, _, _],
        ),
        _(
          function () {
            return (
              _(_) &&
                _({
                  inst: _,
                }),
              _(function () {
                _(_) &&
                  _({
                    inst: _,
                  });
              })
            );
          },
          [_],
        ),
        _(_),
        _
      );
    }
    function _(_) {
      var _ = _.getSnapshot;
      _ = _.value;
      try {
        var _ = _();
        return !_(_, _);
      } catch {
        return !0;
      }
    }
    function _(_, _) {
      return _();
    }
    var _ =
      typeof window > `u` ||
      window.document === void 0 ||
      window.document.createElement === void 0
        ? _
        : _;
    _.useSyncExternalStore =
      _.useSyncExternalStore === void 0 ? _ : _.useSyncExternalStore;
  }),
  _ = _((_, _) => {
    _.exports = _();
  })(),
  _ = function () {};
function _(_) {
  _.reaction = new _(`observer${_.name}`, function () {
    var _;
    ((_.stateVersion = Symbol()), (_ = _.onStoreChange) == null || _.call(_));
  });
}
function _(_, _) {
  if ((_ === void 0 && (_ = `observed`), _())) return _();
  var _ = _.useRef(null);
  if (!_.current) {
    var _ = {
      reaction: null,
      onStoreChange: null,
      stateVersion: Symbol(),
      name: _,
      subscribe: function (_) {
        return (
          _.unregister(_),
          (_.onStoreChange = _),
          _.reaction || (_(_), (_.stateVersion = Symbol())),
          function () {
            var _;
            ((_.onStoreChange = null),
              (_ = _.reaction) == null || _.dispose(),
              (_.reaction = null));
          }
        );
      },
      getSnapshot: function () {
        return _.stateVersion;
      },
    };
    _.current = _;
  }
  var _ = _.current;
  (_.reaction || (_(_), _.register(_, _, _)),
    _.useDebugValue(_.reaction, _),
    (0, _.useSyncExternalStore)(_.subscribe, _.getSnapshot, _));
  var _, _;
  if (
    (_.reaction.track(function () {
      try {
        _ = _();
      } catch (_) {
        _ = _;
      }
    }),
    _)
  )
    throw _;
  return _;
}
var _ = typeof Symbol == `function` && Symbol.for,
  _ = _
    ? Symbol.for(`react.forward_ref`)
    : typeof _.forwardRef == `function` &&
      (0, _.forwardRef)(function (_) {
        return null;
      }).$$typeof,
  _ = _
    ? Symbol.for(`react.memo`)
    : typeof _.memo == `function` &&
      (0, _.memo)(function (_) {
        return null;
      }).$$typeof;
function _(_, _) {
  if (_ && _.$$typeof === _)
    throw Error(
      "[mobx-react-lite] You are trying to use `observer` on a function component wrapped in either another `observer` or `React.memo`. The observer already applies 'React.memo' for you.",
    );
  if (_()) return _;
  var _ = _?.forwardRef ?? !1,
    _ = _,
    _ = _.displayName || _.name;
  if (
    _ &&
    _.$$typeof === _ &&
    ((_ = !0), (_ = _.render), typeof _ != `function`)
  )
    throw Error(
      "[mobx-react-lite] `render` property of ForwardRef was not a function",
    );
  var _ = function (_, _) {
    return _(function () {
      return _(_, _);
    }, _);
  };
  return (
    (_.displayName = _.displayName),
    Object.defineProperty(_, "name", {
      value: _.name,
      writable: !0,
      configurable: !0,
    }),
    _.contextTypes && (_.contextTypes = _.contextTypes),
    _ && (_ = (0, _.forwardRef)(_)),
    (_ = (0, _.memo)(_)),
    _(_, _),
    _
  );
}
var _ = {
  $$typeof: !0,
  render: !0,
  compare: !0,
  type: !0,
  displayName: !0,
};
function _(_, _) {
  Object.keys(_).forEach(function (_) {
    _[_] || Object.defineProperty(_, _, Object.getOwnPropertyDescriptor(_, _));
  });
}
(_(_.unstable_batchedUpdates), _.finalizeAllImmediately);
function _(_, _) {
  if (_(_, _)) return !0;
  if (typeof _ != `object` || !_ || typeof _ != `object` || !_) return !1;
  var _ = Object.keys(_),
    _ = Object.keys(_);
  if (_.length !== _.length) return !1;
  for (var _ = 0; _ < _.length; _++)
    if (!Object.hasOwnProperty.call(_, _[_]) || !_(_[_[_]], _[_[_]])) return !1;
  return !0;
}
function _(_, _) {
  return _ === _ ? _ !== 0 || 1 / _ == 1 / _ : _ !== _ && _ !== _;
}
var _ = Symbol(`patchMixins`),
  _ = Symbol(`patchedDefinition`);
function _(_, _) {
  var _ = (_[_] = _[_] || {}),
    _ = (_[_] = _[_] || {});
  return ((_.locks = _.locks || 0), (_.methods = _.methods || []), _);
}
function _(_, _) {
  var _ = this,
    _ = [...arguments].slice(2);
  _.locks++;
  try {
    var _;
    return (_ != null && (_ = _.apply(this, _)), _);
  } finally {
    (_.locks--,
      _.locks === 0 &&
        _.methods.forEach(function (_) {
          _.apply(_, _);
        }));
  }
}
function _(_, _) {
  return function () {
    var _ = [...arguments];
    _.call.apply(_, [this, _, _].concat(_));
  };
}
function _(_, _, _) {
  var _ = _(_, _);
  _.methods.indexOf(_) < 0 && _.methods.push(_);
  var _ = Object.getOwnPropertyDescriptor(_, _);
  if (!(_ && _[_])) {
    var _ = _[_],
      _ = _(_, _, _ ? _.enumerable : void 0, _, _);
    Object.defineProperty(_, _, _);
  }
}
function _(_, _, _, _, _) {
  var _,
    _ = _(_, _);
  return (
    (_ = {}),
    (_[_] = !0),
    (_.get = function () {
      return _;
    }),
    (_.set = function (_) {
      if (this === _) _ = _(_, _);
      else {
        var _ = _(this, _, _, _, _);
        Object.defineProperty(this, _, _);
      }
    }),
    (_.configurable = !0),
    (_.enumerable = _),
    _
  );
}
var _ = Symbol(`ObserverAdministration`),
  _ = Symbol(`isMobXReactObserver`);
function _(_) {
  return (
    _[_] ??
    (_[_] = {
      reaction: null,
      mounted: !1,
      reactionInvalidatedBeforeMount: !1,
      forceUpdate: null,
      name: _(_.constructor),
      state: void 0,
      props: void 0,
      context: void 0,
    })
  );
}
function _(_) {
  var _ = _.prototype;
  if (_[_]) {
    var _ = _(_);
    throw Error(
      `The provided component class (` +
        _ +
        `) has already been declared as an observer component.`,
    );
  }
  if (((_[_] = !0), _.componentWillReact))
    throw Error(
      `The componentWillReact life-cycle event is no longer supported`,
    );
  if (_.__proto__ !== _.PureComponent) {
    if (!_.shouldComponentUpdate) _.shouldComponentUpdate = _;
    else if (_.shouldComponentUpdate !== _)
      throw Error(
        `It is not allowed to use shouldComponentUpdate in observer based components.`,
      );
  }
  var _ = _.render;
  if (typeof _ != `function`) {
    var _ = _(_);
    throw Error(
      `[mobx-react] class component (` +
        _ +
        ") is missing `render` method.\n`observer` requires `render` being a function defined on prototype.\n`render = () => {}` or `render = function() {}` is not supported.",
    );
  }
  _.render = function () {
    return (
      Object.defineProperty(this, "render", {
        configurable: !1,
        writable: !1,
        value: _() ? _ : _.call(this, _),
      }),
      this.render()
    );
  };
  var _ = _.componentDidMount;
  return (
    (_.componentDidMount = function () {
      var _ = this,
        _ = _(this);
      return (
        (_.mounted = !0),
        _.unregister(this),
        (_.forceUpdate = function () {
          return _.forceUpdate();
        }),
        (!_.reaction || _.reactionInvalidatedBeforeMount) && _.forceUpdate(),
        _?.apply(this, arguments)
      );
    }),
    _(_, `componentWillUnmount`, function () {
      var _;
      if (!_()) {
        var _ = _(this);
        ((_ = _.reaction) == null || _.dispose(),
          (_.reaction = null),
          (_.forceUpdate = null),
          (_.mounted = !1),
          (_.reactionInvalidatedBeforeMount = !1));
      }
    }),
    _
  );
}
function _(_) {
  return _.displayName || _.name || `<component>`;
}
function _(_) {
  var _ = _.bind(this),
    _ = _(this);
  function _() {
    _.reaction || ((_.reaction = _(_)), _.mounted || _.register(this, _, this));
    var _ = void 0,
      _ = void 0;
    if (
      (_.reaction.track(function () {
        try {
          _ = _(!1, _);
        } catch (_) {
          _ = _;
        }
      }),
      _)
    )
      throw _;
    return _;
  }
  return _;
}
function _(_) {
  return new _(_.name + `.render()`, function () {
    if (!_.mounted) _.reactionInvalidatedBeforeMount = !0;
    else
      try {
        _.forceUpdate == null || _.forceUpdate();
      } catch {
        var _;
        ((_ = _.reaction) == null || _.dispose(), (_.reaction = null));
      }
  });
}
function _(_, _) {
  return (
    _() &&
      console.warn(
        `[mobx-react] It seems that a re-rendering of a React component is triggered while in static (server-side) mode. Please make sure components are rendered only once server-side.`,
      ),
    this.state !== _ || !_(this.props, _)
  );
}
function _(_, _) {
  if (_ && _.kind !== `class`)
    throw Error(`The @observer decorator can be used on classes only`);
  return (
    _.isMobxInjector === !0 &&
      console.warn(
        "Mobx observer: You are trying to use `observer` on a component that already has `inject`. Please apply `observer` before applying `inject`",
      ),
    Object.prototype.isPrototypeOf.call(_.Component, _) ||
    Object.prototype.isPrototypeOf.call(_.PureComponent, _)
      ? _(_)
      : _(_)
  );
}
if ((`19.2.9`.split(`.`)[0], !_.Component))
  throw Error(`mobx-react requires React to be available`);
if (!_) throw Error(`mobx-react requires mobx to be available`);
function _(_, _) {
  return (
    (_ = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (_, _) {
          return ((_.__proto__ = _), _);
        }),
    _(_, _)
  );
}
function _(_, _) {
  ((_.prototype = Object.create(_.prototype)),
    (_.prototype.constructor = _),
    _(_, _));
}
var _ = _((_, _) => {
    _.exports = `SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED`;
  }),
  _ = _((_, _) => {
    var _ = _();
    function _() {}
    function _() {}
    ((_.resetWarningCache = _),
      (_.exports = function () {
        function _(_, _, _, _, _, _) {
          if (_ !== _) {
            var _ = Error(
              "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types",
            );
            throw ((_.name = `Invariant Violation`), _);
          }
        }
        _.isRequired = _;
        function _() {
          return _;
        }
        var _ = {
          array: _,
          bigint: _,
          bool: _,
          func: _,
          number: _,
          object: _,
          string: _,
          symbol: _,
          any: _,
          arrayOf: _,
          element: _,
          elementType: _,
          instanceOf: _,
          node: _,
          objectOf: _,
          oneOf: _,
          oneOfType: _,
          shape: _,
          exact: _,
          checkPropTypes: _,
          resetWarningCache: _,
        };
        return ((_.PropTypes = _), _);
      }));
  }),
  _ = _(
    _((_, _) => {
      _.exports = _()();
    })(),
  );
function _() {
  return (
    (_ = Object.assign
      ? Object.assign.bind()
      : function (_) {
          for (var _ = 1; _ < arguments.length; _++) {
            var _ = arguments[_];
            for (var _ in _) ({}).hasOwnProperty.call(_, _) && (_[_] = _[_]);
          }
          return _;
        }),
    _.apply(null, arguments)
  );
}
function _(_) {
  return _.charAt(0) === `/`;
}
function _(_, _) {
  for (var _ = _, _ = _ + 1, _ = _.length; _ < _; _ += 1, _ += 1) _[_] = _[_];
  _.pop();
}
function _(_, _) {
  _ === void 0 && (_ = ``);
  var _ = (_ && _.split(`/`)) || [],
    _ = (_ && _.split(`/`)) || [],
    _ = _ && _(_),
    _ = _ && _(_),
    _ = _ || _;
  if (
    (_ && _(_) ? (_ = _) : _.length && (_.pop(), (_ = _.concat(_))), !_.length)
  )
    return `/`;
  var _;
  if (_.length) {
    var _ = _[_.length - 1];
    _ = _ === `.` || _ === `..` || _ === ``;
  } else _ = !1;
  for (var _ = 0, _ = _.length; _ >= 0; _--) {
    var _ = _[_];
    _ === `.` ? _(_, _) : _ === `..` ? (_(_, _), _++) : _ && (_(_, _), _--);
  }
  if (!_) for (; _--;) _.unshift(`..`);
  !_ || _[0] === `` || (_[0] && _(_[0])) || _.unshift(``);
  var _ = _.join(`/`);
  return (_ && _.substr(-1) !== `/` && (_ += `/`), _);
}
function _(_) {
  return _.valueOf ? _.valueOf() : Object.prototype.valueOf.call(_);
}
function _(_, _) {
  if (_ === _) return !0;
  if (_ == null || _ == null) return !1;
  if (Array.isArray(_))
    return (
      Array.isArray(_) &&
      _.length === _.length &&
      _.every(function (_, _) {
        return _(_, _[_]);
      })
    );
  if (typeof _ == `object` || typeof _ == `object`) {
    var _ = _(_),
      _ = _(_);
    return _ !== _ || _ !== _
      ? _(_, _)
      : Object.keys(Object.assign({}, _, _)).every(function (_) {
          return _(_[_], _[_]);
        });
  }
  return !1;
}
var _ = `Invariant failed`;
function _(_, _) {
  if (!_) throw Error(_);
}
function _(_) {
  return _.charAt(0) === `/` ? _ : `/` + _;
}
function _(_, _) {
  return (
    _.toLowerCase().indexOf(_.toLowerCase()) === 0 &&
    `/?#`.indexOf(_.charAt(_.length)) !== -1
  );
}
function _(_, _) {
  return _(_, _) ? _.substr(_.length) : _;
}
function _(_) {
  return _.charAt(_.length - 1) === `/` ? _.slice(0, -1) : _;
}
function _(_) {
  var _ = _ || `/`,
    _ = ``,
    _ = ``,
    _ = _.indexOf(`#`);
  _ !== -1 && ((_ = _.substr(_)), (_ = _.substr(0, _)));
  var _ = _.indexOf(`?`);
  return (
    _ !== -1 && ((_ = _.substr(_)), (_ = _.substr(0, _))),
    {
      pathname: _,
      search: _ === `?` ? `` : _,
      hash: _ === `#` ? `` : _,
    }
  );
}
function _(_) {
  var _ = _.pathname,
    _ = _.search,
    _ = _.hash,
    _ = _ || `/`;
  return (
    _ && _ !== `?` && (_ += _.charAt(0) === `?` ? _ : `?` + _),
    _ && _ !== `#` && (_ += _.charAt(0) === `#` ? _ : `#` + _),
    _
  );
}
function _(_, _, _, _) {
  var _;
  typeof _ == `string`
    ? ((_ = _(_)), (_.state = _))
    : ((_ = _({}, _)),
      _.pathname === void 0 && (_.pathname = ``),
      _.search
        ? _.search.charAt(0) !== `?` && (_.search = `?` + _.search)
        : (_.search = ``),
      _.hash
        ? _.hash.charAt(0) !== `#` && (_.hash = `#` + _.hash)
        : (_.hash = ``),
      _ !== void 0 && _.state === void 0 && (_.state = _));
  try {
    _.pathname = decodeURI(_.pathname);
  } catch (_) {
    throw _ instanceof URIError
      ? URIError(
          `Pathname "` +
            _.pathname +
            `" could not be decoded. This is likely caused by an invalid percent-encoding.`,
        )
      : _;
  }
  return (
    _ && (_.key = _),
    _
      ? _.pathname
        ? _.pathname.charAt(0) !== `/` &&
          (_.pathname = _(_.pathname, _.pathname))
        : (_.pathname = _.pathname)
      : _.pathname || (_.pathname = `/`),
    _
  );
}
function _(_, _) {
  return (
    _.pathname === _.pathname &&
    _.search === _.search &&
    _.hash === _.hash &&
    _.key === _.key &&
    _(_.state, _.state)
  );
}
function _() {
  var _ = null;
  function _(_) {
    return (
      (_ = _),
      function () {
        _ === _ && (_ = null);
      }
    );
  }
  function _(_, _, _, _) {
    if (_ != null) {
      var _ = typeof _ == `function` ? _(_, _) : _;
      typeof _ == `string`
        ? typeof _ == `function`
          ? _(_, _)
          : _(!0)
        : _(_ !== !1);
    } else _(!0);
  }
  var _ = [];
  function _(_) {
    var _ = !0;
    function _() {
      _ && _.apply(void 0, arguments);
    }
    return (
      _.push(_),
      function () {
        ((_ = !1),
          (_ = _.filter(function (_) {
            return _ !== _;
          })));
      }
    );
  }
  function _() {
    var _ = [...arguments];
    _.forEach(function (_) {
      return _.apply(void 0, _);
    });
  }
  return {
    setPrompt: _,
    confirmTransitionTo: _,
    appendListener: _,
    notifyListeners: _,
  };
}
var _ = !!(
  typeof window < `u` &&
  window.document &&
  window.document.createElement
);
function _(_, _) {
  _(window.confirm(_));
}
function _() {
  var _ = window.navigator.userAgent;
  return (_.indexOf(`Android 2.`) !== -1 || _.indexOf(`Android 4.0`) !== -1) &&
    _.indexOf(`Mobile Safari`) !== -1 &&
    _.indexOf(`Chrome`) === -1 &&
    _.indexOf(`Windows Phone`) === -1
    ? !1
    : window.history && `pushState` in window.history;
}
function _() {
  return window.navigator.userAgent.indexOf(`Trident`) === -1;
}
function _(_) {
  return _.state === void 0 && navigator.userAgent.indexOf(`CriOS`) === -1;
}
var _ = `popstate`,
  _ = `hashchange`;
function _() {
  try {
    return window.history.state || {};
  } catch {
    return {};
  }
}
function _(_) {
  (_ === void 0 && (_ = {}), !_ && _(!1));
  var _ = window.history,
    _ = _(),
    _ = !_(),
    _ = _,
    _ = _.forceRefresh,
    _ = _ !== void 0 && _,
    _ = _.getUserConfirmation,
    _ = _ === void 0 ? _ : _,
    _ = _.keyLength,
    _ = _ === void 0 ? 6 : _,
    _ = _.basename ? _(_(_.basename)) : ``;
  function _(_) {
    var _ = _ || {},
      _ = _.key,
      _ = _.state,
      _ = window.location,
      _ = _.pathname,
      _ = _.search,
      _ = _.hash,
      _ = _ + _ + _;
    return (_ && (_ = _(_, _)), _(_, _, _));
  }
  function _() {
    return Math.random().toString(36).substr(2, _);
  }
  var _ = _();
  function _(_) {
    (_(_, _), (_.length = _.length), _.notifyListeners(_.location, _.action));
  }
  function _(_) {
    _(_) || _(_(_.state));
  }
  function _() {
    _(_(_()));
  }
  var _ = !1;
  function _(_) {
    if (_) ((_ = !1), _());
    else {
      var _ = `POP`;
      _.confirmTransitionTo(_, _, _, function (_) {
        _
          ? _({
              action: _,
              location: _,
            })
          : _(_);
      });
    }
  }
  function _(_) {
    var _ = _.location,
      _ = _.indexOf(_.key);
    _ === -1 && (_ = 0);
    var _ = _.indexOf(_.key);
    _ === -1 && (_ = 0);
    var _ = _ - _;
    _ && ((_ = !0), _(_));
  }
  var _ = _(_()),
    _ = [_.key];
  function _(_) {
    return _ + _(_);
  }
  function _(_, _) {
    var _ = `PUSH`,
      _ = _(_, _, _(), _.location);
    _.confirmTransitionTo(_, _, _, function (_) {
      if (_) {
        var _ = _(_),
          _ = _.key,
          _ = _.state;
        if (_) {
          if (
            (_.pushState(
              {
                key: _,
                state: _,
              },
              null,
              _,
            ),
            _)
          )
            window.location.href = _;
          else {
            var _ = _.indexOf(_.location.key),
              _ = _.slice(0, _ + 1);
            (_.push(_.key),
              (_ = _),
              _({
                action: _,
                location: _,
              }));
          }
        } else window.location.href = _;
      }
    });
  }
  function _(_, _) {
    var _ = `REPLACE`,
      _ = _(_, _, _(), _.location);
    _.confirmTransitionTo(_, _, _, function (_) {
      if (_) {
        var _ = _(_),
          _ = _.key,
          _ = _.state;
        if (_) {
          if (
            (_.replaceState(
              {
                key: _,
                state: _,
              },
              null,
              _,
            ),
            _)
          )
            window.location.replace(_);
          else {
            var _ = _.indexOf(_.location.key);
            (_ !== -1 && (_[_] = _.key),
              _({
                action: _,
                location: _,
              }));
          }
        } else window.location.replace(_);
      }
    });
  }
  function _(_) {
    _._(_);
  }
  function _() {
    _(-1);
  }
  function _() {
    _(1);
  }
  var _ = 0;
  function _(_) {
    ((_ += _),
      _ === 1 && _ === 1
        ? (window.addEventListener(_, _), _ && window.addEventListener(_, _))
        : _ === 0 &&
          (window.removeEventListener(_, _),
          _ && window.removeEventListener(_, _)));
  }
  var _ = !1;
  function _(_) {
    _ === void 0 && (_ = !1);
    var _ = _.setPrompt(_);
    return (
      (_ ||= (_(1), !0)),
      function () {
        return (_ && ((_ = !1), _(-1)), _());
      }
    );
  }
  function _(_) {
    var _ = _.appendListener(_);
    return (
      _(1),
      function () {
        (_(-1), _());
      }
    );
  }
  var _ = {
    length: _.length,
    action: `POP`,
    location: _,
    createHref: _,
    push: _,
    replace: _,
    _: _,
    goBack: _,
    goForward: _,
    block: _,
    listen: _,
  };
  return _;
}
var _ = _((_, _) => {
    _.exports =
      Array.isArray ||
      function (_) {
        return Object.prototype.toString.call(_) == `[object Array]`;
      };
  }),
  _ = _((_, _) => {
    var _ = _();
    ((_.exports = _),
      (_.exports.parse = _),
      (_.exports.compile = _),
      (_.exports.tokensToFunction = _),
      (_.exports.tokensToRegExp = _));
    var _ = RegExp(
      `(\\\\.)|([\\/.])?(?:(?:\\:(\\w+)(?:\\(((?:\\\\.|[^\\\\()])+)\\))?|\\(((?:\\\\.|[^\\\\()])+)\\))([+*?])?|(\\*))`,
      `g`,
    );
    function _(_, _) {
      for (
        var _ = [], _ = 0, _ = 0, _ = ``, _ = (_ && _.delimiter) || `/`, _;
        (_ = _.exec(_)) != null;
      ) {
        var _ = _[0],
          _ = _[1],
          _ = _.index;
        if (((_ += _.slice(_, _)), (_ = _ + _.length), _)) _ += _[1];
        else {
          var _ = _[_],
            _ = _[2],
            _ = _[3],
            _ = _[4],
            _ = _[5],
            _ = _[6],
            _ = _[7];
          _ &&= (_.push(_), ``);
          var _ = _ != null && _ != null && _ !== _,
            _ = _ === `+` || _ === `*`,
            _ = _ === `?` || _ === `*`,
            _ = _ || _,
            _ = _ || _,
            _ =
              _ || (typeof _[_.length - 1] == `string` ? _[_.length - 1] : ``);
          _.push({
            name: _ || _++,
            prefix: _ || ``,
            delimiter: _,
            optional: _,
            repeat: _,
            partial: _,
            asterisk: !!_,
            pattern: _ ? _(_) : _ ? `.*` : _(_, _),
          });
        }
      }
      return (_ < _.length && (_ += _.substr(_)), _ && _.push(_), _);
    }
    function _(_, _) {
      return !_ || _.indexOf(_) > -1
        ? `[^` + _(_) + `]+?`
        : _(_) + `|(?:(?!` + _(_) + `)[^` + _(_) + `])+?`;
    }
    function _(_, _) {
      return _(_(_, _), _);
    }
    function _(_) {
      return encodeURI(_).replace(/[\/?#]/g, function (_) {
        return `%` + _.charCodeAt(0).toString(16).toUpperCase();
      });
    }
    function _(_) {
      return encodeURI(_).replace(/[?#]/g, function (_) {
        return `%` + _.charCodeAt(0).toString(16).toUpperCase();
      });
    }
    function _(_, _) {
      for (var _ = Array(_.length), _ = 0; _ < _.length; _++)
        typeof _[_] == `object` &&
          (_[_] = RegExp(`^(?:` + _[_].pattern + `)$`, _(_)));
      return function (_, _) {
        for (
          var _ = ``,
            _ = _ || {},
            _ = (_ || {}).pretty ? _ : encodeURIComponent,
            _ = 0;
          _ < _.length;
          _++
        ) {
          var _ = _[_];
          if (typeof _ == `string`) _ += _;
          else {
            var _ = _[_.name],
              _;
            if (_ == null) {
              if (_.optional) {
                _.partial && (_ += _.prefix);
                continue;
              }
              throw TypeError(`Expected "` + _.name + `" to be defined`);
            }
            if (_(_)) {
              if (!_.repeat)
                throw TypeError(
                  `Expected "` +
                    _.name +
                    '" to not repeat, but received `' +
                    JSON.stringify(_) +
                    "`",
                );
              if (_.length === 0) {
                if (_.optional) continue;
                throw TypeError(`Expected "` + _.name + `" to not be empty`);
              }
              for (var _ = 0; _ < _.length; _++) {
                if (((_ = _(_[_])), !_[_].test(_)))
                  throw TypeError(
                    `Expected all "` +
                      _.name +
                      `" to match "` +
                      _.pattern +
                      '", but received `' +
                      JSON.stringify(_) +
                      "`",
                  );
                _ += (_ === 0 ? _.prefix : _.delimiter) + _;
              }
            } else {
              if (((_ = _.asterisk ? _(_) : _(_)), !_[_].test(_)))
                throw TypeError(
                  `Expected "` +
                    _.name +
                    `" to match "` +
                    _.pattern +
                    `", but received "` +
                    _ +
                    `"`,
                );
              _ += _.prefix + _;
            }
          }
        }
        return _;
      };
    }
    function _(_) {
      return _.replace(/([.+*?=^!:${}()[\]|\/\\])/g, `\\$1`);
    }
    function _(_) {
      return _.replace(/([=!:$\/()])/g, `\\$1`);
    }
    function _(_, _) {
      return ((_.keys = _), _);
    }
    function _(_) {
      return _ && _.sensitive ? `` : `i`;
    }
    function _(_, _) {
      var _ = _.source.match(/\((?!\?)/g);
      if (_)
        for (var _ = 0; _ < _.length; _++)
          _.push({
            name: _,
            prefix: null,
            delimiter: null,
            optional: !1,
            repeat: !1,
            partial: !1,
            asterisk: !1,
            pattern: null,
          });
      return _(_, _);
    }
    function _(_, _, _) {
      for (var _ = [], _ = 0; _ < _.length; _++) _.push(_(_[_], _, _).source);
      return _(RegExp(`(?:` + _.join(`|`) + `)`, _(_)), _);
    }
    function _(_, _, _) {
      return _(_(_, _), _, _);
    }
    function _(_, _, _) {
      (_(_) || ((_ = _ || _), (_ = [])), (_ ||= {}));
      for (
        var _ = _.strict, _ = _.end !== !1, _ = ``, _ = 0;
        _ < _.length;
        _++
      ) {
        var _ = _[_];
        if (typeof _ == `string`) _ += _(_);
        else {
          var _ = _(_.prefix),
            _ = `(?:` + _.pattern + `)`;
          (_.push(_),
            _.repeat && (_ += `(?:` + _ + _ + `)*`),
            (_ = _.optional
              ? _.partial
                ? _ + `(` + _ + `)?`
                : `(?:` + _ + `(` + _ + `))?`
              : _ + `(` + _ + `)`),
            (_ += _));
        }
      }
      var _ = _(_.delimiter || `/`),
        _ = _.slice(-_.length) === _;
      return (
        _ || (_ = (_ ? _.slice(0, -_.length) : _) + `(?:` + _ + `(?=$))?`),
        (_ += _ ? `$` : _ && _ ? `` : `(?=` + _ + `|$)`),
        _(RegExp(`^` + _, _(_)), _)
      );
    }
    function _(_, _, _) {
      return (
        _(_) || ((_ = _ || _), (_ = [])),
        (_ ||= {}),
        _ instanceof RegExp ? _(_, _) : _(_) ? _(_, _, _) : _(_, _, _)
      );
    }
  }),
  _ = _((_) => {
    typeof Symbol == `function` && Symbol.for;
  }),
  _ = _((_, _) => {
    _.exports = _();
  }),
  _ = _(_());
_();
function _(_, _) {
  if (_ == null) return {};
  var _ = {};
  for (var _ in _)
    if ({}.hasOwnProperty.call(_, _)) {
      if (_.indexOf(_) !== -1) continue;
      _[_] = _[_];
    }
  return _;
}
var _ = _((_) => {
    var _ = typeof Symbol == `function` && Symbol.for,
      _ = _ ? Symbol.for(`react.element`) : 60103,
      _ = _ ? Symbol.for(`react.portal`) : 60106,
      _ = _ ? Symbol.for(`react.fragment`) : 60107,
      _ = _ ? Symbol.for(`react.strict_mode`) : 60108,
      _ = _ ? Symbol.for(`react.profiler`) : 60114,
      _ = _ ? Symbol.for(`react.provider`) : 60109,
      _ = _ ? Symbol.for(`react.context`) : 60110,
      _ = _ ? Symbol.for(`react.async_mode`) : 60111,
      _ = _ ? Symbol.for(`react.concurrent_mode`) : 60111,
      _ = _ ? Symbol.for(`react.forward_ref`) : 60112,
      _ = _ ? Symbol.for(`react.suspense`) : 60113,
      _ = _ ? Symbol.for(`react.suspense_list`) : 60120,
      _ = _ ? Symbol.for(`react.memo`) : 60115,
      _ = _ ? Symbol.for(`react.lazy`) : 60116,
      _ = _ ? Symbol.for(`react.block`) : 60121,
      _ = _ ? Symbol.for(`react.fundamental`) : 60117,
      _ = _ ? Symbol.for(`react.responder`) : 60118,
      _ = _ ? Symbol.for(`react.scope`) : 60119;
    function _(_) {
      if (typeof _ == `object` && _) {
        var _ = _.$$typeof;
        switch (_) {
          case _:
            switch (((_ = _.type), _)) {
              case _:
              case _:
              case _:
              case _:
              case _:
              case _:
                return _;
              default:
                switch (((_ &&= _.$$typeof), _)) {
                  case _:
                  case _:
                  case _:
                  case _:
                  case _:
                    return _;
                  default:
                    return _;
                }
            }
          case _:
            return _;
        }
      }
    }
    function _(_) {
      return _(_) === _;
    }
    ((_.AsyncMode = _),
      (_.ConcurrentMode = _),
      (_.ContextConsumer = _),
      (_.ContextProvider = _),
      (_.Element = _),
      (_.ForwardRef = _),
      (_.Fragment = _),
      (_.Lazy = _),
      (_.Memo = _),
      (_.Portal = _),
      (_.Profiler = _),
      (_.StrictMode = _),
      (_.Suspense = _),
      (_.isAsyncMode = function (_) {
        return _(_) || _(_) === _;
      }),
      (_.isConcurrentMode = _),
      (_.isContextConsumer = function (_) {
        return _(_) === _;
      }),
      (_.isContextProvider = function (_) {
        return _(_) === _;
      }),
      (_.isElement = function (_) {
        return typeof _ == `object` && !!_ && _.$$typeof === _;
      }),
      (_.isForwardRef = function (_) {
        return _(_) === _;
      }),
      (_.isFragment = function (_) {
        return _(_) === _;
      }),
      (_.isLazy = function (_) {
        return _(_) === _;
      }),
      (_.isMemo = function (_) {
        return _(_) === _;
      }),
      (_.isPortal = function (_) {
        return _(_) === _;
      }),
      (_.isProfiler = function (_) {
        return _(_) === _;
      }),
      (_.isStrictMode = function (_) {
        return _(_) === _;
      }),
      (_.isSuspense = function (_) {
        return _(_) === _;
      }),
      (_.isValidElementType = function (_) {
        return (
          typeof _ == `string` ||
          typeof _ == `function` ||
          _ === _ ||
          _ === _ ||
          _ === _ ||
          _ === _ ||
          _ === _ ||
          _ === _ ||
          (typeof _ == `object` &&
            !!_ &&
            (_.$$typeof === _ ||
              _.$$typeof === _ ||
              _.$$typeof === _ ||
              _.$$typeof === _ ||
              _.$$typeof === _ ||
              _.$$typeof === _ ||
              _.$$typeof === _ ||
              _.$$typeof === _ ||
              _.$$typeof === _))
        );
      }),
      (_.typeOf = _));
  }),
  _ = _((_, _) => {
    _.exports = _();
  });
_((_, _) => {
  var _ = _(),
    _ = {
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
    _ = {
      name: !0,
      length: !0,
      prototype: !0,
      caller: !0,
      callee: !0,
      arguments: !0,
      arity: !0,
    },
    _ = {
      $$typeof: !0,
      render: !0,
      defaultProps: !0,
      displayName: !0,
      propTypes: !0,
    },
    _ = {
      $$typeof: !0,
      compare: !0,
      defaultProps: !0,
      displayName: !0,
      propTypes: !0,
      type: !0,
    },
    _ = {};
  ((_[_.ForwardRef] = _), (_[_.Memo] = _));
  function _(_) {
    return _.isMemo(_) ? _ : _[_.$$typeof] || _;
  }
  var _ = Object.defineProperty,
    _ = Object.getOwnPropertyNames,
    _ = Object.getOwnPropertySymbols,
    _ = Object.getOwnPropertyDescriptor,
    _ = Object.getPrototypeOf,
    _ = Object.prototype;
  function _(_, _, _) {
    if (typeof _ != `string`) {
      if (_) {
        var _ = _(_);
        _ && _ !== _ && _(_, _, _);
      }
      var _ = _(_);
      _ && (_ = _.concat(_(_)));
      for (var _ = _(_), _ = _(_), _ = 0; _ < _.length; ++_) {
        var _ = _[_];
        if (!_[_] && !(_ && _[_]) && !(_ && _[_]) && !(_ && _[_])) {
          var _ = _(_, _);
          try {
            _(_, _, _);
          } catch {}
        }
      }
    }
    return _;
  }
  _.exports = _;
})();
var _ = 1073741823,
  _ =
    typeof globalThis < `u`
      ? globalThis
      : typeof window < `u`
        ? window
        : typeof global < `u`
          ? global
          : {};
function _() {
  var _ = `__global_unique_id__`;
  return (_[_] = (_[_] || 0) + 1);
}
function _(_, _) {
  return _ === _ ? _ !== 0 || 1 / _ == 1 / _ : _ !== _ && _ !== _;
}
function _(_) {
  var _ = [];
  return {
    _: function (_) {
      _.push(_);
    },
    off: function (_) {
      _ = _.filter(function (_) {
        return _ !== _;
      });
    },
    get: function () {
      return _;
    },
    set: function (_, _) {
      ((_ = _),
        _.forEach(function (_) {
          return _(_, _);
        }));
    },
  };
}
function _(_) {
  return Array.isArray(_) ? _[0] : _;
}
function _(_, _) {
  var _,
    _,
    _ = `__create-react-context-` + _() + `__`,
    _ = (function (_) {
      _(_, _);
      function _() {
        var _,
          _ = [...arguments];
        return (
          (_ = _.call.apply(_, [this].concat(_)) || this),
          (_.emitter = _(_.props.value)),
          _
        );
      }
      var _ = _.prototype;
      return (
        (_.getChildContext = function () {
          var _ = {};
          return ((_[_] = this.emitter), _);
        }),
        (_.componentWillReceiveProps = function (_) {
          if (this.props.value !== _.value) {
            var _ = this.props.value,
              _ = _.value,
              _;
            _(_, _)
              ? (_ = 0)
              : ((_ = typeof _ == `function` ? _(_, _) : _),
                (_ |= 0),
                _ !== 0 && this.emitter.set(_.value, _));
          }
        }),
        (_.render = function () {
          return this.props.children;
        }),
        _
      );
    })(_.Component);
  _.childContextTypes = ((_ = {}), (_[_] = _.default.object.isRequired), _);
  var _ = (function (_) {
    _(_, _);
    function _() {
      var _,
        _ = [...arguments];
      return (
        (_ = _.call.apply(_, [this].concat(_)) || this),
        (_.observedBits = void 0),
        (_.state = {
          value: _.getValue(),
        }),
        (_.onUpdate = function (_, _) {
          (_.observedBits | 0) & _ &&
            _.setState({
              value: _.getValue(),
            });
        }),
        _
      );
    }
    var _ = _.prototype;
    return (
      (_.componentWillReceiveProps = function (_) {
        var _ = _.observedBits;
        this.observedBits = _ ?? _;
      }),
      (_.componentDidMount = function () {
        this.context[_] && this.context[_]._(this.onUpdate);
        var _ = this.props.observedBits;
        this.observedBits = _ ?? _;
      }),
      (_.componentWillUnmount = function () {
        this.context[_] && this.context[_].off(this.onUpdate);
      }),
      (_.getValue = function () {
        return this.context[_] ? this.context[_].get() : _;
      }),
      (_.render = function () {
        return _(this.props.children)(this.state.value);
      }),
      _
    );
  })(_.Component);
  return (
    (_.contextTypes = ((_ = {}), (_[_] = _.default.object), _)),
    {
      Provider: _,
      Consumer: _,
    }
  );
}
var _ = _.createContext || _,
  _ = function (_) {
    var _ = _();
    return ((_.displayName = _), _);
  },
  _ = _(`Router-History`),
  _ = _(`Router`),
  _ = (function (_) {
    (_(_, _),
      (_.computeRootMatch = function (_) {
        return {
          path: `/`,
          url: `/`,
          params: {},
          isExact: _ === `/`,
        };
      }));
    function _(_) {
      var _ = _.call(this, _) || this;
      return (
        (_.state = {
          location: _.history.location,
        }),
        (_._isMounted = !1),
        (_._pendingLocation = null),
        _.staticContext ||
          (_.unlisten = _.history.listen(function (_) {
            _._pendingLocation = _;
          })),
        _
      );
    }
    var _ = _.prototype;
    return (
      (_.componentDidMount = function () {
        var _ = this;
        ((this._isMounted = !0),
          this.unlisten && this.unlisten(),
          this.props.staticContext ||
            (this.unlisten = this.props.history.listen(function (_) {
              _._isMounted &&
                _.setState({
                  location: _,
                });
            })),
          this._pendingLocation &&
            this.setState({
              location: this._pendingLocation,
            }));
      }),
      (_.componentWillUnmount = function () {
        this.unlisten &&
          (this.unlisten(),
          (this._isMounted = !1),
          (this._pendingLocation = null));
      }),
      (_.render = function () {
        return _.createElement(
          _.Provider,
          {
            value: {
              history: this.props.history,
              location: this.state.location,
              match: _.computeRootMatch(this.state.location.pathname),
              staticContext: this.props.staticContext,
            },
          },
          _.createElement(_.Provider, {
            children: this.props.children || null,
            value: this.props.history,
          }),
        );
      }),
      _
    );
  })(_.Component);
_.Component;
var _ = (function (_) {
    _(_, _);
    function _() {
      return _.apply(this, arguments) || this;
    }
    var _ = _.prototype;
    return (
      (_.componentDidMount = function () {
        this.props.onMount && this.props.onMount.call(this, this);
      }),
      (_.componentDidUpdate = function (_) {
        this.props.onUpdate && this.props.onUpdate.call(this, this, _);
      }),
      (_.componentWillUnmount = function () {
        this.props.onUnmount && this.props.onUnmount.call(this, this);
      }),
      (_.render = function () {
        return null;
      }),
      _
    );
  })(_.Component),
  _ = {},
  _ = 1e4,
  _ = 0;
function _(_) {
  if (_[_]) return _[_];
  var _ = _.default.compile(_);
  return (_ < _ && ((_[_] = _), _++), _);
}
function _(_, _) {
  return (
    _ === void 0 && (_ = `/`),
    _ === void 0 && (_ = {}),
    _ === `/`
      ? _
      : _(_)(_, {
          pretty: !0,
        })
  );
}
function _(_) {
  var _ = _.computedMatch,
    _ = _._,
    _ = _.push,
    _ = _ !== void 0 && _;
  return _.createElement(_.Consumer, null, function (_) {
    !_ && _(!1);
    var _ = _.history,
      _ = _.staticContext,
      _ = _ ? _.push : _.replace,
      _ = _(
        _
          ? typeof _ == `string`
            ? _(_, _.params)
            : _({}, _, {
                pathname: _(_.pathname, _.params),
              })
          : _,
      );
    return _
      ? (_(_), null)
      : _.createElement(_, {
          onMount: function () {
            _(_);
          },
          onUpdate: function (_, _) {
            var _ = _(_._);
            _(
              _,
              _({}, _, {
                key: _.key,
              }),
            ) || _(_);
          },
          _: _,
        });
  });
}
var _ = {},
  _ = 1e4,
  _ = 0;
function _(_, _) {
  var _ = `` + _.end + _.strict + _.sensitive,
    _ = _[_] || (_[_] = {});
  if (_[_]) return _[_];
  var _ = [],
    _ = {
      regexp: (0, _.default)(_, _, _),
      keys: _,
    };
  return (_ < _ && ((_[_] = _), _++), _);
}
function _(_, _) {
  (_ === void 0 && (_ = {}),
    (typeof _ == `string` || Array.isArray(_)) &&
      (_ = {
        path: _,
      }));
  var _ = _,
    _ = _.path,
    _ = _.exact,
    _ = _ !== void 0 && _,
    _ = _.strict,
    _ = _ !== void 0 && _,
    _ = _.sensitive,
    _ = _ !== void 0 && _;
  return [].concat(_).reduce(function (_, _) {
    if (!_ && _ !== ``) return null;
    if (_) return _;
    var _ = _(_, {
        end: _,
        strict: _,
        sensitive: _,
      }),
      _ = _.regexp,
      _ = _.keys,
      _ = _.exec(_);
    if (!_) return null;
    var _ = _[0],
      _ = _.slice(1),
      _ = _ === _;
    return _ && !_
      ? null
      : {
          path: _,
          url: _ === `/` && _ === `` ? `/` : _,
          isExact: _,
          params: _.reduce(function (_, _, _) {
            return ((_[_.name] = _[_]), _);
          }, {}),
        };
  }, null);
}
function _(_) {
  return _.Children.count(_) === 0;
}
var _ = (function (_) {
  _(_, _);
  function _() {
    return _.apply(this, arguments) || this;
  }
  var _ = _.prototype;
  return (
    (_.render = function () {
      var _ = this;
      return _.createElement(_.Consumer, null, function (_) {
        !_ && _(!1);
        var _ = _.props.location || _.location,
          _ = _.props.computedMatch
            ? _.props.computedMatch
            : _.props.path
              ? _(_.pathname, _.props)
              : _.match,
          _ = _({}, _, {
            location: _,
            match: _,
          }),
          _ = _.props,
          _ = _.children,
          _ = _.component,
          _ = _.render;
        return (
          Array.isArray(_) && _(_) && (_ = null),
          _.createElement(
            _.Provider,
            {
              value: _,
            },
            _.match
              ? _
                ? typeof _ == `function`
                  ? _(_)
                  : _
                : _
                  ? _.createElement(_, _)
                  : _
                    ? _(_)
                    : null
              : typeof _ == `function`
                ? _(_)
                : null,
          )
        );
      });
    }),
    _
  );
})(_.Component);
_.Component;
var _ = (function (_) {
  _(_, _);
  function _() {
    return _.apply(this, arguments) || this;
  }
  var _ = _.prototype;
  return (
    (_.render = function () {
      var _ = this;
      return _.createElement(_.Consumer, null, function (_) {
        !_ && _(!1);
        var _ = _.props.location || _.location,
          _,
          _;
        return (
          _.Children.forEach(_.props.children, function (_) {
            if (_ == null && _.isValidElement(_)) {
              _ = _;
              var _ = _.props.path || _.props.from;
              _ = _
                ? _(
                    _.pathname,
                    _({}, _.props, {
                      path: _,
                    }),
                  )
                : _.match;
            }
          }),
          _
            ? _.cloneElement(_, {
                location: _,
                computedMatch: _,
              })
            : null
        );
      });
    }),
    _
  );
})(_.Component);
_.useContext;
var _ = (function (_) {
  _(_, _);
  function _() {
    var _,
      _ = [...arguments];
    return (
      (_ = _.call.apply(_, [this].concat(_)) || this),
      (_.history = _(_.props)),
      _
    );
  }
  var _ = _.prototype;
  return (
    (_.render = function () {
      return _.createElement(_, {
        history: this.history,
        children: this.props.children,
      });
    }),
    _
  );
})(_.Component);
_.Component;
var _ = function (_, _) {
    return typeof _ == `function` ? _(_) : _;
  },
  _ = function (_, _) {
    return typeof _ == `string` ? _(_, null, null, _) : _;
  },
  _ = function (_) {
    return _;
  },
  _ = _.forwardRef;
_ === void 0 && (_ = _);
function _(_) {
  return !!(_.metaKey || _.altKey || _.ctrlKey || _.shiftKey);
}
var _ = _(function (_, _) {
    var _ = _.innerRef,
      _ = _.navigate,
      _ = _.onClick,
      _ = _(_, [`innerRef`, `navigate`, `onClick`]),
      _ = _.target,
      _ = _({}, _, {
        onClick: function (_) {
          try {
            _ && _(_);
          } catch (_) {
            throw (_.preventDefault(), _);
          }
          _.defaultPrevented ||
            _.button !== 0 ||
            (_ && _ !== `_self`) ||
            _(_) ||
            (_.preventDefault(), _());
        },
      });
    return ((_.ref = _ === _ ? _ : _ || _), _.createElement(`a`, _));
  }),
  _ = _(function (_, _) {
    var _ = _.component,
      _ = _ === void 0 ? _ : _,
      _ = _.replace,
      _ = _._,
      _ = _.innerRef,
      _ = _(_, [`component`, `replace`, `to`, `innerRef`]);
    return _.createElement(_.Consumer, null, function (_) {
      !_ && _(!1);
      var _ = _.history,
        _ = _(_(_, _.location), _.location),
        _ = _ ? _.createHref(_) : ``,
        _ = _({}, _, {
          href: _,
          navigate: function () {
            var _ = _(_, _.location),
              _ = _(_.location) === _(_(_));
            (_ || _ ? _.replace : _.push)(_);
          },
        });
      return (
        _ === _ ? (_.innerRef = _) : (_.ref = _ || _), _.createElement(_, _)
      );
    });
  }),
  _ = function (_) {
    return _;
  },
  _ = _.forwardRef;
_ === void 0 && (_ = _);
function _() {
  return [...arguments]
    .filter(function (_) {
      return _;
    })
    .join(` `);
}
_(function (_, _) {
  var _ = _[`aria-current`],
    _ = _ === void 0 ? `page` : _,
    _ = _.activeClassName,
    _ = _ === void 0 ? `active` : _,
    _ = _.activeStyle,
    _ = _.className,
    _ = _.exact,
    _ = _.isActive,
    _ = _.location,
    _ = _.sensitive,
    _ = _.strict,
    _ = _.style,
    _ = _._,
    _ = _.innerRef,
    _ = _(_, [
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
  return _.createElement(_.Consumer, null, function (_) {
    !_ && _(!1);
    var _ = _ || _.location,
      _ = _(_(_, _), _),
      _ = _.pathname,
      _ = _ && _.replace(/([.+*?=^!:${}()[\]|/\\])/g, `\\$1`),
      _ = _
        ? _(_.pathname, {
            path: _,
            exact: _,
            sensitive: _,
            strict: _,
          })
        : null,
      _ = !!(_ ? _(_, _) : _),
      _ = typeof _ == `function` ? _(_) : _,
      _ = typeof _ == `function` ? _(_) : _;
    _ && ((_ = _(_, _)), (_ = _({}, _, _)));
    var _ = _(
      {
        "aria-current": (_ && _) || null,
        className: _,
        style: _,
        _: _,
      },
      _,
    );
    return (
      _ === _ ? (_.innerRef = _) : (_.ref = _ || _), _.createElement(_, _)
    );
  });
});
function _(_, _) {
  _ != null &&
    (typeof _ == `function` ? _(_) : `current` in _ && (_.current = _));
}
function _(..._) {
  return _.useCallback((_) => {
    for (let _ of _) _(_, _);
  }, _);
}
function _(_, _) {
  let _ = _.useRef(void 0);
  return _.useCallback((_) => {
    (_.current && _.current(), (_.current = _(_)));
  }, _);
}
function _(_, _) {
  let _ = _.useRef(!1);
  (_.useLayoutEffect(
    () => () => {
      _.current && _(_, void 0);
    },
    [_],
  ),
    _.useLayoutEffect(() => {
      (_ || _.current) && (_(_, _), (_.current = !!_));
    }, [_, _]));
}
function _(_, _) {
  let _ = _.lastIndexOf(`.`);
  if (_ == -1) return !1;
  let _ = _.substring(0, _),
    _ = _.substring(_ + 1),
    _ = _(_, _);
  return _ !== null && typeof _[_] == `function`;
}
function _(_, _) {
  let _ = (_) => _ && typeof _ == `object`,
    _ = _?.SteamClient;
  for (let _ of _.split(`.`)) {
    if (!_(_) || !(_ in _)) return null;
    _ = _[_];
  }
  return _(_) ? _ : null;
}
function _(_) {
  return _ != null && _.focus !== void 0;
}
function _(_, _) {
  let _ = _;
  for (; _;) {
    if (
      (_.parentNode?.nodeType == Node.DOCUMENT_FRAGMENT_NODE &&
        (_ = _.parentNode.host),
      _ == _)
    )
      return !0;
    _ = _.parentElement;
  }
  return !1;
}
function _(_, _) {
  let _ = 0,
    _ = 0;
  return (
    _.right < _.left
      ? (_ = _.left - _.right)
      : _.left > _.right && (_ = _.left - _.right),
    _.bottom < _.top
      ? (_ = _.top - _.bottom)
      : _.top > _.bottom && (_ = _.top - _.bottom),
    Math.sqrt(_ * _ + _ * _)
  );
}
function _(_, _) {
  return {
    top: _.screenTop + _.top,
    bottom: _.screenTop + _.bottom,
    left: _.screenLeft + _.left,
    right: _.screenLeft + _.right,
  };
}
function _(_) {
  let _;
  return (
    _ && _(_.currentTarget) && (_ = _.currentTarget.ownerDocument.defaultView),
    _
  );
}
function _() {
  return _(document);
}
function _(_) {
  let _ = {};
  return (
    _.querySelectorAll(`link[rel="stylesheet"]`).forEach((_) => {
      _[_.href] = _;
    }),
    _
  );
}
function _(_, _) {
  _(_.document, _, !0);
}
function _(_, _, _) {
  let _ = Object.assign({}, _),
    _ = _.getElementsByTagName(`head`)[0],
    _ = _.getElementsByTagName(`link`),
    _ = _.length;
  for (let _ = 0; _ < _; ++_) {
    let _ = _[_];
    _[_.href] ? delete _[_.href] : _ && _.parentNode?.removeChild(_);
  }
  let _ = [];
  for (let _ in _) {
    let _ = _[_],
      _ = _.createElement(`link`);
    for (let _ = 0; _ < _.attributes.length; _++) {
      let _ = _.attributes.item(_);
      _.setAttribute(_.name, _.value);
    }
    _.push(_);
  }
  return (_.prepend(..._), _);
}
function _(_, _, _, _) {
  _.useEffect(() => {
    if (_ && _)
      return (
        _.addEventListener(_, _, _), () => _.removeEventListener(_, _, _)
      );
  }, [_, _, _]);
}
function _(_, _, _, _) {
  return _(
    _,
    `message`,
    _.useCallback(
      function (_) {
        _.data === _ && _(_, _);
      },
      [_, _, _],
    ),
    _,
  );
}
function _() {
  let [, _] = _.useState(0);
  return _.useCallback(() => _((_) => _ + 1), []);
}
function _(_, _) {
  _.useLayoutEffect(() => {
    if (!_ || !_) return;
    let _ = _.Register(_);
    return () => _.Unregister();
  }, [_, _]);
}
function _(_) {
  return _;
}
function _() {}
function _(_) {
  return _.useSyncExternalStore(
    _ ? _.SyncStore : _,
    _ ? _.GetValue : _,
    _ ? _.GetValue : _,
  );
}
function _(_, _) {
  let [_, _] = _.useState(_);
  return (
    _.useEffect(() => {
      if (_) _(!0);
      else {
        let _ = window.setTimeout(() => _(!1), _);
        return () => window.clearTimeout(_);
      }
    }, [_, _]),
    _
  );
}
function _(_, _) {
  return _(_, _) || _;
}
var _ = _(
    _((_, _) => {
      (function () {
        var _ = {}.hasOwnProperty;
        function _() {
          for (var _ = ``, _ = 0; _ < arguments.length; _++) {
            var _ = arguments[_];
            _ && (_ = _(_, _(_)));
          }
          return _;
        }
        function _(_) {
          if (typeof _ == `string` || typeof _ == `number`) return _;
          if (typeof _ != `object`) return ``;
          if (Array.isArray(_)) return _.apply(null, _);
          if (
            _.toString !== Object.prototype.toString &&
            !_.toString.toString().includes(`[native code]`)
          )
            return _.toString();
          var _ = ``;
          for (var _ in _) _.call(_, _) && _[_] && (_ = _(_, _));
          return _;
        }
        function _(_, _) {
          return _ ? (_ ? _ + ` ` + _ : _ + _) : _;
        }
        _ !== void 0 && _.exports
          ? ((_.default = _), (_.exports = _))
          : typeof define == `function` &&
              typeof define.amd == `object` &&
              define.amd
            ? define(`classnames`, [], function () {
                return _;
              })
            : (window.classNames = _);
      })();
    })(),
    1,
  ),
  _ = (function (_) {
    return (
      (_[(_.LaunchGame = 0)] = `LaunchGame`),
      (_[(_.FriendMessage = 1)] = `FriendMessage`),
      (_[(_.ChatMention = 2)] = `ChatMention`),
      (_[(_.ChatMessage = 3)] = `ChatMessage`),
      (_[(_.ToastMessage = 4)] = `ToastMessage`),
      (_[(_.ToastAchievement = 5)] = `ToastAchievement`),
      (_[(_.ToastMisc = 6)] = `ToastMisc`),
      (_[(_.ToastMiscShort = 7)] = `ToastMiscShort`),
      (_[(_.FriendOnline = 8)] = `FriendOnline`),
      (_[(_.FriendInGame = 9)] = `FriendInGame`),
      (_[(_.VolSound = 10)] = `VolSound`),
      (_[(_.ShowModal = 11)] = `ShowModal`),
      (_[(_.HideModal = 12)] = `HideModal`),
      (_[(_.IntoGameDetail = 13)] = `IntoGameDetail`),
      (_[(_.OutOfGameDetail = 14)] = `OutOfGameDetail`),
      (_[(_.PagedNavigation = 15)] = `PagedNavigation`),
      (_[(_.ToggleOn = 16)] = `ToggleOn`),
      (_[(_.ToggleOff = 17)] = `ToggleOff`),
      (_[(_.SliderUp = 18)] = `SliderUp`),
      (_[(_.SliderDown = 19)] = `SliderDown`),
      (_[(_.ChangeTabs = 20)] = `ChangeTabs`),
      (_[(_.DefaultOk = 21)] = `DefaultOk`),
      (_[(_.OpenSideMenu = 22)] = `OpenSideMenu`),
      (_[(_.CloseSideMenu = 23)] = `CloseSideMenu`),
      (_[(_.BasicNav = 24)] = `BasicNav`),
      (_[(_.FailedNav = 25)] = `FailedNav`),
      (_[(_.Typing = 26)] = `Typing`),
      (_[(_.TimerExpired = 27)] = `TimerExpired`),
      (_[(_.Screenshot = 28)] = `Screenshot`),
      _
    );
  })({}),
  _ = new (class {
    m_fnCallbackOnPlaySound = new _();
    m_fnCallbackOnSuppressSound = new _();
    RegisterCallbackOnPlaySound(_) {
      return this.m_fnCallbackOnPlaySound.Register(_);
    }
    PlayNavSound(_, _) {
      this.m_fnCallbackOnPlaySound.Dispatch(_, _);
    }
    RegisterCallbackOnSuppressNavImminentSound(_) {
      return this.m_fnCallbackOnSuppressSound.Register(_);
    }
    SuppressImminentNavSound() {
      this.m_fnCallbackOnSuppressSound.Dispatch();
    }
  })(),
  _ = class {
    m_sName;
    m_fnIdGenerator = void 0;
    constructor(_, _) {
      ((this.m_sName = _),
        (this.m_fnIdGenerator = _),
        _.Get().RegisterLogName(_));
    }
    Debug(..._) {
      this.Log(0, ..._);
    }
    Info(..._) {
      this.Log(1, ..._);
    }
    Warning(..._) {
      this.Log(2, ..._);
    }
    Error(..._) {
      this.Log(3, ..._);
    }
    Assert(_, ..._) {
      _ || this.Log(3, `Assertion failed:`, ..._);
    }
    IsDebugEnabled() {
      return _.Get().IsDebugLogEnabled(this.m_sName);
    }
    Log(_, ..._) {
      let _ = _.Get().IsDebugLogEnabled(this.m_sName);
      if (_ == 0 && !_) return;
      let _ = this.m_sName,
        _ = this.m_fnIdGenerator?.() ?? null;
      _ != null && (_ += ` (` + _ + `)`);
      let _ = _.Get().IncludeBacktraceInLog,
        _ = _.Get().AllowCSSInLogStyling;
      _(_, _, _, _, _, this.m_sName, ..._);
    }
  };
(_([_], _.prototype, `Debug`, null),
  _([_], _.prototype, `Info`, null),
  _([_], _.prototype, `Warning`, null),
  _([_], _.prototype, `Error`, null),
  _([_], _.prototype, `Assert`, null));
var _ = class _ {
  static k_EnabledLogNames_StorageKey = `EnabledWebLogs`;
  static k_IncludeBacktraceInLog_StorageKey = `IncludeBacktraceInLog`;
  static k_AllowCSSInLogColors_StorageKey = `AllowCSSInLogColors`;
  m_setKnownDebugLogs = new Set();
  m_setEnabledDebugLogs = new Set();
  m_bIncludeBacktraceInLog = !1;
  m_bAllowCSSInLogStyling = !0;
  m_SettingsChangedCallback = new _();
  m_bLoading = !0;
  constructor() {
    this.LoadSettings();
  }
  LogAsLogManager(..._) {
    _(
      1,
      !0,
      this.IncludeBacktraceInLog,
      this.AllowCSSInLogStyling,
      `LogManager`,
      `LogManager`,
      ..._,
    );
  }
  async LoadSettings() {
    let _ = (_, _) => {
      try {
        let _ = localStorage.getItem(_);
        return _ ? JSON.parse(_) : _;
      } catch {
        return _;
      }
    };
    ((this.m_bIncludeBacktraceInLog = !!_(
      _.k_IncludeBacktraceInLog_StorageKey,
      !1,
    )),
      (this.m_bAllowCSSInLogStyling = !!_(
        _.k_AllowCSSInLogColors_StorageKey,
        !0,
      )));
    let _ = _(_.k_EnabledLogNames_StorageKey, void 0);
    if (Array.isArray(_)) {
      this.m_setEnabledDebugLogs = new Set(_);
      for (let _ of _) this.m_setKnownDebugLogs.add(_);
      this.LogAsLogManager(
        `Loaded debug enabled log names. Will print log messages for:`,
        Array.from(this.m_setEnabledDebugLogs),
      );
    }
    ((this.m_bLoading = !1), this.m_SettingsChangedCallback.Dispatch());
  }
  async SaveSettings() {
    (localStorage.setItem(
      _.k_EnabledLogNames_StorageKey,
      JSON.stringify(Array.from(this.m_setEnabledDebugLogs)),
    ),
      localStorage.setItem(
        _.k_IncludeBacktraceInLog_StorageKey,
        JSON.stringify(this.m_bIncludeBacktraceInLog),
      ),
      localStorage.setItem(
        _.k_AllowCSSInLogColors_StorageKey,
        JSON.stringify(this.m_bAllowCSSInLogStyling),
      ),
      this.LogAsLogManager(
        `Saved enabled debug log names. Will print log messages for:`,
        Array.from(this.m_setEnabledDebugLogs),
      ));
  }
  PrintEnabledLogs(..._) {
    (_ &&
      _.length > 0 &&
      console.warn(
        `Use DebugLogEnable( '${_.join(`', '`)}' ) to enable a log. This function tells you what's enabled.`,
      ),
      this.LogAsLogManager(
        `Will print log messages for:`,
        Array.from(this.m_setEnabledDebugLogs),
      ));
  }
  static Get() {
    return (
      globalThis.g_LogManager ?? (globalThis.g_LogManager = new _()),
      globalThis.g_LogManager
    );
  }
  get Loading() {
    return this.m_bLoading;
  }
  get LogNames() {
    return this.m_setKnownDebugLogs.values();
  }
  RegisterLogName(_) {
    this.m_setKnownDebugLogs.add(_);
  }
  IsLogName(_) {
    return this.m_setKnownDebugLogs.has(_);
  }
  IsDebugLogEnabled(_) {
    return this.m_setEnabledDebugLogs.has(_);
  }
  async ToggleDebugLogEnabled(_) {
    this.SetDebugLogEnabled(_, !this.IsDebugLogEnabled(_));
  }
  async SetDebugLogEnabled(_, _) {
    this.IsLogName(_)
      ? (_
          ? this.m_setEnabledDebugLogs.add(_)
          : this.m_setEnabledDebugLogs.delete(_),
        this.m_SettingsChangedCallback.Dispatch(),
        await this.SaveSettings())
      : console.warn(
          `No log named "${_}", available logs:`,
          this.GetLogNames(),
        );
  }
  async SetDebugLogsEnabled(_, ..._) {
    _.forEach((_) => this.SetDebugLogEnabled(_, _));
  }
  async SetAllDebugLogsEnabled(_) {
    ((this.m_setEnabledDebugLogs = _
      ? new Set(this.m_setKnownDebugLogs)
      : new Set()),
      this.m_SettingsChangedCallback.Dispatch(),
      await this.SaveSettings());
  }
  RegisterForSettingsChanges(_) {
    return this.m_SettingsChangedCallback.Register(_);
  }
  get IncludeBacktraceInLog() {
    return this.m_bIncludeBacktraceInLog;
  }
  async SetIncludeBacktraceInLog(_) {
    ((this.m_bIncludeBacktraceInLog = _),
      this.m_SettingsChangedCallback.Dispatch(),
      await this.SaveSettings());
  }
  get AllowCSSInLogStyling() {
    return this.m_bAllowCSSInLogStyling;
  }
  async SetAllowCSSInLogStyling(_) {
    ((this.m_bAllowCSSInLogStyling = _),
      this.m_SettingsChangedCallback.Dispatch(),
      await this.SaveSettings());
  }
  GetLogNames() {
    return Array.from(this.LogNames).sort();
  }
};
function _(_) {
  let _ = 0;
  for (let _ = 0; _ < _.length; _++) _ = _.charCodeAt(_) + ((_ << 5) - _);
  return [(_ | 0) & 255, (_ >> 8) & 255, (_ >> 16) & 255];
}
function _(_) {
  return (_[0] * 299 + _[1] * 587 + _[2] * 114) / 1e3 >= 128;
}
function _(_) {
  switch (_) {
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
function _(_, _, _, _, _, _, ..._) {
  let _ = _;
  _ && (_ = _(_) + ` ` + _);
  let _;
  if (_ && _) {
    let _ = _(_).map((_, _) =>
        Math.round(
          Math.max(0, Math.min(255, ((_ / 255 - 0.5) * 0.8 + 0.15) * 255)),
        ),
      ),
      _ = _(_),
      _ = _.length >= 1 && typeof _[0] == `string` && _[0].includes(`%c`),
      _ = _ && _.shift();
    _ = [
      `%c${_}%c:${_ ? ` %c` + _ : ``}`,
      `color: ${_ ? `black` : `white`}; background: rgb(${_.join(`,`)}); padding: 0 1ch; border-radius: 3px;`,
      `color: transparent; margin-right: -1ch`,
      ...(_ ? [``] : []),
      ..._,
    ];
  } else _ = [`${_}:`, ..._];
  if (_)
    (console.groupCollapsed(..._),
      console.trace(`Callstack`),
      console.groupEnd());
  else
    switch (_) {
      case 0:
      case 1:
        console.log(..._);
        break;
      case 2:
        console.warn(..._);
        break;
      case 3:
        console.clogerror ? console.clogerror(3, ..._) : console.error(..._);
    }
}
((window.DebugLogEnable = (..._) => _.Get().SetDebugLogsEnabled(!0, ..._)),
  (window.DebugLogDisable = (..._) => _.Get().SetDebugLogsEnabled(!1, ..._)),
  (window.DebugLogEnableAll = () => _.Get().SetAllDebugLogsEnabled(!0)),
  (window.DebugLogDisableAll = () => _.Get().SetAllDebugLogsEnabled(!1)),
  (window.DebugLogEnableBacktrace = () => _.Get().SetIncludeBacktraceInLog(!0)),
  (window.DebugLogDisableBacktrace = () =>
    _.Get().SetIncludeBacktraceInLog(!1)),
  (window.DebugLogNames = () => _.Get().GetLogNames()),
  (window.DebugLogEnabled = (..._) => _.Get().PrintEnabledLogs(..._)),
  (window.EnableSteamConsole = (_ = !0) =>
    _.Get().SetDebugLogEnabled(`SteamClient`, _)));
var _ = (function (_) {
  return (
    (_[(_.INVALID = 0)] = `INVALID`),
    (_[(_._ = 1)] = `OK`),
    (_[(_.CANCEL = 2)] = `CANCEL`),
    (_[(_.SECONDARY = 3)] = `SECONDARY`),
    (_[(_.OPTIONS = 4)] = `OPTIONS`),
    (_[(_.BUMPER_LEFT = 5)] = `BUMPER_LEFT`),
    (_[(_.BUMPER_RIGHT = 6)] = `BUMPER_RIGHT`),
    (_[(_.TRIGGER_LEFT = 7)] = `TRIGGER_LEFT`),
    (_[(_.TRIGGER_RIGHT = 8)] = `TRIGGER_RIGHT`),
    (_[(_.DIR_UP = 9)] = `DIR_UP`),
    (_[(_.DIR_DOWN = 10)] = `DIR_DOWN`),
    (_[(_.DIR_LEFT = 11)] = `DIR_LEFT`),
    (_[(_.DIR_RIGHT = 12)] = `DIR_RIGHT`),
    (_[(_.SELECT = 13)] = `SELECT`),
    (_[(_.START = 14)] = `START`),
    (_[(_.LSTICK_CLICK = 15)] = `LSTICK_CLICK`),
    (_[(_.RSTICK_CLICK = 16)] = `RSTICK_CLICK`),
    (_[(_.LSTICK_TOUCH = 17)] = `LSTICK_TOUCH`),
    (_[(_.RSTICK_TOUCH = 18)] = `RSTICK_TOUCH`),
    (_[(_.LPAD_TOUCH = 19)] = `LPAD_TOUCH`),
    (_[(_.LPAD_CLICK = 20)] = `LPAD_CLICK`),
    (_[(_.RPAD_TOUCH = 21)] = `RPAD_TOUCH`),
    (_[(_.RPAD_CLICK = 22)] = `RPAD_CLICK`),
    (_[(_.REAR_LEFT_UPPER = 23)] = `REAR_LEFT_UPPER`),
    (_[(_.REAR_LEFT_LOWER = 24)] = `REAR_LEFT_LOWER`),
    (_[(_.REAR_RIGHT_UPPER = 25)] = `REAR_RIGHT_UPPER`),
    (_[(_.REAR_RIGHT_LOWER = 26)] = `REAR_RIGHT_LOWER`),
    (_[(_.STEAM_GUIDE = 27)] = `STEAM_GUIDE`),
    (_[(_.STEAM_QUICK_MENU = 28)] = `STEAM_QUICK_MENU`),
    (_[(_.DUMMY_INPUT = 29)] = `DUMMY_INPUT`),
    _
  );
})({});
function _(_) {
  return typeof _ == `object` && !!_ && `value` in _;
}
function _(_, _) {
  return _(_) && _(_)
    ? _.value === _.value &&
        !!_.bShowOnLeft == !!_.bShowOnLeft &&
        !!_.bShowOnFloatingVRFooter == !!_.bShowOnFloatingVRFooter
    : _ === _;
}
var _ = (function (_) {
  return (
    (_[(_.GAMEPAD = 0)] = `GAMEPAD`),
    (_[(_.KEYBOARD = 1)] = `KEYBOARD`),
    (_[(_.APPLICATION = 2)] = `APPLICATION`),
    (_[(_.BROWSER = 3)] = `BROWSER`),
    (_[(_.AUTOFOCUS = 4)] = `AUTOFOCUS`),
    _
  );
})({});
(_._, _.CANCEL, _.SECONDARY, _.OPTIONS, _.START);
function _(_, _, _) {
  return (_.addEventListener(_, _), () => _(_, _, _));
}
function _(_, _, _) {
  _.removeEventListener(_, _);
}
function _(_, _) {
  return _(_, `vgp_onbuttondown`, _);
}
function _(_, _) {
  return _(_, `vgp_onbuttonup`, _);
}
function _(_, _) {
  return _(_, `vgp_onok`, _(_));
}
function _(_, _) {
  return _(_, `vgp_oncancel`, _(_));
}
function _(_, _) {
  return _(_, `vgp_onsecondaryaction`, _(_));
}
function _(_, _) {
  return _(_, `vgp_onoptions`, _(_));
}
function _(_, _) {
  return _(_, `vgp_onmenu`, _(_));
}
function _(_, _) {
  return _(_, `vgp_ondirection`, _(_));
}
function _(_, _) {
  return _(_, `vgp_onfocus`, _);
}
function _(_, _) {
  return _(_, `vgp_onblur`, _);
}
function _(_, _) {
  return _(_, `vgp_requestfocus`, _(_));
}
function _(_) {
  return (_) => {
    _(_) !== !1 && (_.stopPropagation(), _.preventDefault());
  };
}
function _(_) {
  let {
      onOKActionDescription: _,
      onCancelActionDescription: _,
      onSecondaryActionDescription: _,
      onOptionsActionDescription: _,
      onMenuActionDescription: _,
      actionDescriptionMap: _,
    } = _,
    _ = {
      ..._,
    };
  return (
    _ !== void 0 && (_[_._] = _),
    _ !== void 0 && (_[_.CANCEL] = _),
    _ !== void 0 && (_[_.SECONDARY] = _),
    _ !== void 0 && (_[_.OPTIONS] = _),
    _ !== void 0 && (_[_.START] = _),
    _
  );
}
var _ = _(),
  _ = new _(`GamepadEvents`).Debug;
function _(_, _, _) {
  (_ === void 0 &&
    (_ = [
      _.onButtonDown,
      _.onButtonUp,
      _.onOKButton,
      _.onCancelButton,
      _.onSecondaryButton,
      _.onOptionsButton,
      _.onMenuButton,
      _.onGamepadDirection,
      _.onGamepadFocus,
      _.onGamepadBlur,
    ]),
    _.useEffect(() => {
      let _ = _.current,
        _ = [];
      return (
        _ &&
          (_.onButtonDown && _.push(_(_, _.onButtonDown)),
          _.onButtonUp && _.push(_(_, _.onButtonUp)),
          _.onOKButton && _.push(_(_, _.onOKButton)),
          _.onCancelButton && _.push(_(_, _.onCancelButton)),
          _.onSecondaryButton && _.push(_(_, _.onSecondaryButton)),
          _.onOptionsButton && _.push(_(_, _.onOptionsButton)),
          _.onMenuButton && _.push(_(_, _.onMenuButton)),
          _.onGamepadDirection && _.push(_(_, _.onGamepadDirection)),
          _.onGamepadFocus && _.push(_(_, _.onGamepadFocus)),
          _.onGamepadBlur && _.push(_(_, _.onGamepadBlur))),
        () => _.forEach((_) => _())
      );
    }, _));
}
function _(_) {
  return (_.stopPropagation(), !1);
}
function _(_, _, _) {
  let { onButtonDown: _, ..._ } = _,
    _ = _.useCallback(
      (_) => {
        (_ && _(_),
          _(
            `Gamepad Event fired:`,
            _.detail.button,
            `, handled:`,
            _ != null,
            `, propagation stopped:`,
            _.cancelBubble,
          ),
          !_.cancelBubble && _.OnRootButtonDown(_));
      },
      [_, _],
    );
  (_(_, _),
    _(
      {
        onButtonDown: _,
        onButtonUp: _,
        onOKButton: _,
        onCancelButton: _,
        onSecondaryButton: _,
        onOptionsButton: _,
        onMenuButton: _,
        onGamepadDirection: _,
        onGamepadFocus: _,
        onGamepadBlur: _,
      },
      _,
      [_],
    ));
}
var _ = new _(`FocusHistory`),
  _ = _.Debug,
  _ = class _ {
    m_root;
    constructor(_) {
      this.m_root = _;
    }
    static SerializeNavState(_, _ = !0, _ = !0) {
      return {
        root: _.SerializeNavNode(_, _, _),
        bHadFocus: _.BFocusWithin() && _.Tree.BIsActiveWithinContext(),
      };
    }
    static SerializeNavNode(_, _ = !0, _ = !0) {
      let _,
        [_, _] = _.GetChildren();
      _.length &&
        _ != -1 &&
        _ &&
        (_ = _.map((_, _) => _.SerializeNavNode(_, _ == _ || _, _)));
      let _ = {
        rgChildren: _,
      };
      return (
        _.NavKey && (_.sNavKey = _.NavKey), _ != -1 && (_.iActiveChild = _), _
      );
    }
    static RestoreSerializedNavState(_, _, _ = 0) {
      let { root: _, bHadFocus: _ } = _;
      _.Tree.Controller.RestoreHistoryTransaction(() => {
        (_.RestoreSerializedNavNode(_, _),
          (_ == 1 || (_ == 0 && _)) && _.BTakeFocus(_.APPLICATION));
      });
    }
    static RestoreSerializedNavNode(_, _, _ = 0) {
      let { sNavKey: _, iActiveChild: _ = -1, rgChildren: _ } = _;
      (_ && _(_ == _.NavKey, `navkey mismatch`), _.SetActiveChild(_));
      let _ = _.IsDebugEnabled() ? `[${_.Tree._}]${_(_)}` : ``;
      if (_ && _.length) {
        let [_] = _.GetChildren();
        if (_ != -1 && _.IsDebugEnabled()) {
          let _ = _.length != _.length;
          _(
            `${_}Restoring node ${_.NavKey} which had active child ${_} of ${_.length}${_ ? `- now ${_.length} children.` : ``}`,
          );
        }
        let _ = new Map();
        _.forEach((_) => {
          _.NavKey && _.set(_.NavKey, _);
        });
        for (let _ of _) {
          if (!_.sNavKey) continue;
          let _ = _.get(_.sNavKey);
          _ && _.RestoreSerializedNavNode(_, _, _ + 1);
        }
        if (_ != -1 && _[_]?.sNavKey) {
          let _ = _.get(_[_].sNavKey);
          (_(
            `${_}Restoring node ${_.NavKey}, child with focus: ${_[_].sNavKey} ${_ === void 0 ? `MISSING!!` : ``}`,
          ),
            _ && _.SetActiveChild(_.indexOf(_)));
        }
        let _ = 0,
          _ = 0;
        for (; _ < _.length && _ < _.length;) {
          for (; _ < _.length && _[_].NavKey;) _++;
          for (; _ < _.length && _[_].sNavKey;) _++;
          if (_ >= _.length || _ >= _.length) break;
          (_.RestoreSerializedNavNode(_[_], _[_], _ + 1), _++, _++);
        }
      }
    }
  };
function _(_) {
  return _.SerializeNavState(_, !0, !1);
}
function _(_, _, _ = 0) {
  return _.RestoreSerializedNavState(_, _, _);
}
var _ = class extends _ {
    m_rgHistory = [];
    PushState() {
      this.m_rgHistory.push(_.SerializeNavState(this.m_root));
    }
    PopState(_ = 0) {
      this.m_rgHistory.length &&
        _.RestoreSerializedNavState(this.m_root, this.m_rgHistory.pop(), _);
    }
  },
  _ = class extends _ {
    m_mapHistory = new Map();
    SaveState(_) {
      this.m_mapHistory.set(_, _.SerializeNavState(this.m_root));
    }
    RestoreState(_, _ = 0) {
      let _ = this.m_mapHistory.get(_);
      return _
        ? (console.log(`Restoring history for state ${_}`),
          _.RestoreSerializedNavState(this.m_root, _, _),
          !0)
        : !1;
    }
  };
function _(_) {
  if (_ == 0) return ``;
  let _ = ``;
  for (let _ = 0; _ < _; _++) _ += `*`;
  return ((_ += ` `), _);
}
function _(_) {
  return _ != null && _.focus !== void 0;
}
function _(_, _) {
  let _ = 0,
    _ = 0;
  return (
    _.right < _.left
      ? (_ = _.left - _.right)
      : _.left > _.right && (_ = _.left - _.right),
    _.bottom < _.top
      ? (_ = _.top - _.bottom)
      : _.top > _.bottom && (_ = _.top - _.bottom),
    Math.sqrt(_ * _ + _ * _)
  );
}
function _(_) {
  let _;
  return (_ && (_ = _.ownerDocument.defaultView), _);
}
function _(_, _) {
  let _ = _?.parentElement;
  for (; _;) {
    if (_(_)) {
      let _ = window.getComputedStyle(_);
      if (
        _.position == `fixed` ||
        _.position == `sticky` ||
        ((!_ || _ == `x`) &&
          (_.overflowX == `scroll` || _.overflowX == `auto`)) ||
        ((!_ || _ == `y`) && (_.overflowY == `scroll` || _.overflowY == `auto`))
      )
        break;
    }
    _ = _.parentElement;
  }
  return _(_) ? _ : null;
}
function _(_, _) {
  if (!(`ownerDocument` in _)) return !0;
  let _ = _.ownerDocument.defaultView.getComputedStyle(_),
    _ = _ === `x` ? _.overflowX : _.overflowY;
  return _ === `auto` || _ === `scroll`;
}
var _ = {
  _: `y`,
  _: `x`,
};
function _(_, _, _) {
  return _ == null || _ == null
    ? _ === _
    : typeof _ != `object` ||
        typeof _ != `object` ||
        Object.keys(_).length !== Object.keys(_).length
      ? !1
      : ((_ ??= (_, _) => _ === _),
        Object.keys(_).every((_) => _.hasOwnProperty(_) && _(_[_], _[_])));
}
function _(_, _, _) {
  let _ = [],
    [_, _] = _.GetChildren(),
    _ = _.GetActiveChild(),
    _,
    _ = _ ? _.Element?.getBoundingClientRect() : null;
  if (_) {
    let _ = _(_, _, _);
    if (
      _ &&
      !_.offScreen &&
      ((_ = _(_, _, _.overlap, _)), _ && !_.visibility.offScreen)
    )
      return _;
    _ &&
      _.push({
        child: _,
        visibility: _,
      });
  }
  let _ = _ || _;
  for (let _ = 0; _ < _.length; _++) {
    let _ = _[_];
    if (_ == _) continue;
    let _ = _(_, _, _ ?? void 0);
    _ &&
      _.push({
        child: _,
        visibility: _,
      });
  }
  _.sort(_);
  let _;
  for (let _ of _) {
    let { child: _, visibility: _ } = _;
    if (
      _.offScreen &&
      _ &&
      (!_.visibility.offScreen ||
        (_.distance && _.distance > _.visibility.distance))
    )
      break;
    let _ = _ == _ ? _ : _(_, _, _.overlap || _, _ ?? void 0);
    _ && (!_ || _(_, _) < 0) && (_ = _);
  }
  return _;
}
function _(_, _, _, _) {
  switch (_.GetFocusable()) {
    case `none`:
      return;
    case `children`:
      return _(_, _.overlap || _, _);
    case `self`:
      return {
        child: _,
        visibility: _,
      };
  }
}
function _(_, _) {
  let _ = _.visibility,
    _ = _.visibility;
  return _.offScreen
    ? _.offScreen
      ? _.distance - _.distance
      : 1
    : _.offScreen
      ? -1
      : _.distance - _.distance;
}
function _(_, _, _) {
  let _ = _.Element?.getBoundingClientRect(),
    _ = _.GetFocusable(),
    _;
  if (_ == `none` || !_ || !_) return null;
  if (_ == `self`) {
    if (
      _.top < _.top ||
      _.right > _.right ||
      _.bottom > _.bottom ||
      _.left < _.left
    ) {
      let _ = _.top + _.height / 2,
        _ = _.left + _.width / 2;
      if (_ < _.top)
        return {
          offScreen: `top`,
          distance: _.top - _,
        };
      if (_ > _.right)
        return {
          offScreen: `right`,
          distance: _ - _.right,
        };
      if (_ > _.bottom)
        return {
          offScreen: `bottom`,
          distance: _ - _.bottom,
        };
      if (_ < _.left)
        return {
          offScreen: `left`,
          distance: _.left - _,
        };
    }
    _ && (_ = _(_, _));
  } else if (_ == `children`) {
    let _ = _.Element;
    if (!_) return null;
    if (_.scrollHeight > _.height || _.scrollWidth > _.width) {
      let _ = _.ownerDocument.defaultView.getComputedStyle(_);
      if (_.overflowX == `visible` || _.overflowY == `visible`)
        return {
          overlap: _,
        };
    }
    if (_.bottom < _.top)
      return {
        offScreen: `top`,
        distance: _.top - _.bottom,
      };
    if (_.left > _.right)
      return {
        offScreen: `right`,
        distance: _.left - _.right,
      };
    if (_.top > _.bottom)
      return {
        offScreen: `bottom`,
        distance: _.top - _.bottom,
      };
    if (_.right < _.left)
      return {
        offScreen: `left`,
        distance: _.left - _.right,
      };
  }
  return {
    overlap: {
      top: Math.max(_.top, _.top),
      right: Math.min(_.right, _.right),
      bottom: Math.min(_.bottom, _.bottom),
      left: Math.max(_.left, _.left),
    },
    distance: _,
  };
}
var _ = class {
    m_options;
    m_msStart;
    m_msEnd;
    m_bActive = !1;
    m_fnBoundAnimationFunc = void 0;
    m_window;
    constructor(_, _) {
      ((this.m_window = _),
        (this.m_options = {
          timing: `sine`,
          ..._,
        }));
    }
    Start() {
      ((this.m_msStart = performance.now()),
        (this.m_msEnd = this.m_msStart + this.m_options.msDuration));
      let _;
      switch (this.m_options.timing) {
        case `linear`:
          _ = function (_) {
            return _;
          };
          break;
        case `cubic-in-out`:
          _ = function (_) {
            return _ < 0.5
              ? 4 * _ * _ * _
              : (_ - 1) * (2 * _ - 2) * (2 * _ - 2) + 1;
          };
          break;
        default:
          _ = function (_) {
            return 0.5 - Math.cos(_ * Math._) / 2;
          };
      }
      ((this.m_bActive = !0),
        (this.m_fnBoundAnimationFunc = this.OnInterval.bind(this, _)),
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
    OnInterval(_) {
      if (!this.m_bActive) return;
      let _ = performance.now() - this.m_msStart;
      if (_ >= this.m_options.msDuration) {
        this.End();
        return;
      }
      let _ = _ / this.m_options.msDuration;
      try {
        this.Update(_(_));
      } catch {}
      this.m_window.requestAnimationFrame(this.m_fnBoundAnimationFunc);
    }
    ClearInterval() {
      this.m_bActive = !1;
    }
  },
  _ = class extends _ {
    m_fnCallback;
    constructor(_, _, _) {
      (super(_, _), (this.m_fnCallback = _));
    }
    Update(_) {
      this.m_fnCallback(_);
    }
  },
  _ = class extends _ {
    m_object;
    m_propTargets;
    m_props = {};
    constructor(_, _, _) {
      (super(`ownerDocument` in _ ? _(_) : _, _),
        (this.m_object = _),
        (this.m_propTargets = _));
    }
    Start() {
      this.m_props = {};
      for (let _ in this.m_propTargets) {
        let _ = parseFloat(this.m_object[_]) || 0,
          _ = this.m_propTargets[_];
        _ != _ &&
          (this.m_props[_] = {
            start: _,
            end: _,
          });
      }
      super.Start();
    }
    Update(_) {
      for (let _ in this.m_props) {
        let _ = this.m_props[_],
          _ = _.start + (_.end - _.start) * _;
        this.m_object[_] = _;
      }
    }
  },
  _ = new _(`ScrollSnap`).Debug,
  _,
  _ = 500;
function _(_, _, _, _, _) {
  let _ = _.Element;
  if (!_) return;
  let _ = [
    {
      node: _,
      eScrollType: _.m_Properties?.scrollIntoViewType,
    },
  ];
  for (let _ = _.Parent; _; _ = _.Parent) {
    let _ = _.m_Properties?.scrollIntoViewWhenChildFocused,
      _ = _.m_Properties?.scrollIntoViewType;
    if (_) {
      let _ = {
        node: _,
        eScrollType: _,
      };
      _ === `force` ? (_ = [_]) : _.push(_);
    }
    if (_ !== void 0)
      for (let _ = _.length - 1; _ >= 0 && _[_].eScrollType === void 0; _--)
        _[_].eScrollType = _;
  }
  for (; _.length;) {
    let { node: _, eScrollType: _ } = _.pop(),
      _ = _.length == 0;
    if (
      (_ === void 0 && (_ = _.Standard),
      _?.m_Properties?.fnScrollIntoViewHandler &&
        _.m_Properties.fnScrollIntoViewHandler(_, _, _) !== !1)
    )
      continue;
    let _ = _.m_element,
      _ = _ == _.NoTransform || _ == _.NoTransformSparseContent || !_;
    if (!_ && _ !== _.GAMEPAD)
      (_(`No previous element for scrolling, will jump`),
        _
          ? _(_, _, `auto`)
          : (_(`Scrolling Into View ('auto' via browser scrollIntoView):`, _),
            _?.scrollIntoView({
              behavior: `auto`,
              block: `nearest`,
              inline: `nearest`,
            })));
    else {
      let _ = _ ? _(_) : _.getBoundingClientRect(),
        _ = _.ownerDocument.defaultView.innerHeight,
        _ = _ ? 40 : Math.max(_ * 0.4, 40),
        _ = !1,
        _ = _ && performance.now() - _ < _;
      (_ || _.bottom < -_ || _.top > _ + _) &&
        ((_ = !0),
        _ ||
          _(
            `Disabling smooth scrolling, ${_.bottom} < ${-_}, ${_.top} > ${_} + ${_} `,
          ));
      let _ = _ ? `auto` : `smooth`;
      (_ && (_ = performance.now()),
        _.Tree.Controller.BIsRestoringHistory() && (_ = `auto`),
        _
          ? _(_, _, _)
          : (_(`Scrolling Into View ('${_}' via browser scrollIntoView):`, _),
            _.scrollIntoView({
              behavior: _,
              block: `nearest`,
            })));
    }
  }
  _(_, _);
}
function _(_, _) {
  let _ = _(_);
  if (!_) return;
  let _ = null;
  for (let _ = _; _; _ = _.GetNavParentCrossingTrees())
    _.m_Properties?.scrollRegionToStartOrEnd && (_ = _);
  if (_)
    for (
      let _ = _;
      _ &&
      !(
        _.BHasFocusableChildInDirection(_, !0) ||
        (_ != _ &&
          _.Element &&
          _.m_Properties?.scrollRegionToStartOrEnd &&
          _(_.Element, _, _, _ == _.Tree.Root, _.Element),
        _.HasMovementHandler(_)) ||
        _ == _
      );
      _ = _.GetNavParentCrossingTrees()
    );
}
function _(_, _, _, _, _) {
  let _ = _,
    _ = _.ownerDocument;
  if (
    ((_ || _ == _.body) && _.defaultView && !_(_, _) && (_ = _.defaultView),
    !_(_, _))
  )
    return;
  let _ = _(_);
  if (_ == `y`) {
    let _ = _ == _.DIR_DOWN ? _.MaxScrollTop() : 0;
    if (_ == _.DIR_UP && _ && _(_, _)) return;
    _.scrollTo({
      top: _,
      behavior: `smooth`,
    });
  } else {
    let _ = _ == _.DIR_RIGHT ? _.MaxScrollLeft() : 0;
    _.scrollTo({
      left: _,
      behavior: `smooth`,
    });
  }
}
function _(_, _) {
  let _ = `ownerDocument` in _ ? _ : null;
  for (let _ = _; _ && _ != _; _ = _.parentElement) {
    let _ = _.ownerDocument.defaultView?.getComputedStyle(_).position;
    if (_ == `fixed` || _ == `sticky`) return !1;
  }
  let _, _, _;
  `ownerDocument` in _
    ? ((_ = _.getBoundingClientRect().top + _.clientTop),
      (_ = _.clientHeight),
      (_ = _.scrollTop))
    : ((_ = 0), (_ = _.innerHeight), (_ = _.scrollY));
  let _ = _.getBoundingClientRect();
  return _.height > _ ? !1 : _.bottom - _ + _ > _ + 1;
}
function _(_) {
  if (!_)
    return {
      left: 0,
      top: 0,
      right: 0,
      bottom: 0,
    };
  if (!(`ownerDocument` in _))
    return {
      left: 0,
      right: _.innerWidth,
      top: 0,
      bottom: _.innerHeight,
    };
  let _ = 0,
    _ = 0,
    _ = _;
  for (; _;) {
    if (`ownerDocument` in _) {
      let _ = window.getComputedStyle(_);
      if (_.position === `fixed` || _.position === `sticky`) break;
    }
    ((_ += _.offsetTop), (_ += _.offsetLeft), (_ = _.offsetParent));
  }
  for (_ = _?.parentElement; _;) {
    let { scrollTop: _, scrollLeft: _ } = _(_);
    if (((_ -= _), (_ -= _), `ownerDocument` in _)) {
      let _ = window.getComputedStyle(_);
      if (_.position === `fixed` || _.position === `sticky`) break;
    }
    _ = _.parentElement;
  }
  return {
    left: _,
    top: _,
    right: _ + _.offsetWidth,
    bottom: _ + _.offsetHeight,
  };
}
function _(_, _) {
  return _ == `x`
    ? [_.left, _.right, _.right - _.left]
    : [_.top, _.bottom, _.bottom - _.top];
}
function _(_, _, _, _) {
  let [_, _, _] = _(_, _),
    [_, _, _] = _(_, _),
    [_, _] = _(_, _);
  if (_ < _ && _ > _) return 0;
  let _ = _ - _,
    _ = _ + _,
    _ = _ > _;
  return (_ < _ && !_) || (_ > _ && _)
    ? _ - _
    : (_ < _ && _) || (_ > _ && !_)
      ? _ - _
      : 0;
}
function _(_) {
  return _ == `auto`
    ? 0
    : _.endsWith(`px`)
      ? parseInt(_)
      : (console.log(`Unsupported length`, _), 0);
}
function _(_) {
  let _;
  return (
    (_ =
      `ownerDocument` in _
        ? _.ownerDocument.defaultView.getComputedStyle(_)
        : _.document.defaultView.getComputedStyle(
            window.document.documentElement,
          )),
    {
      left: _(_.scrollPaddingLeft),
      right: _(_.scrollPaddingRight),
      top: _(_.scrollPaddingTop),
      bottom: _(_.scrollPaddingBottom),
    }
  );
}
function _(_) {
  if (!(`ownerDocument` in _))
    return {
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
    };
  let _ = _.ownerDocument.defaultView.getComputedStyle(_);
  return {
    left: _(_.scrollMarginLeft),
    right: _(_.scrollMarginRight),
    top: _(_.scrollMarginTop),
    bottom: _(_.scrollMarginBottom),
  };
}
function _(_, _) {
  let _ = _(_);
  return {
    left: Math.max(0, _.left + _.left),
    right: Math.max(0, _.right - _.right),
    top: Math.max(0, _.top + _.top),
    bottom: Math.max(0, _.bottom - _.bottom),
  };
}
function _(_) {
  return _ > -1 && _ < 1;
}
function _(_, _, _, _, _) {
  (_(
    `----------------------------------------------------------------------------------`,
  ),
    _(`Scrolling Into View (NoTransform):`, _));
  let _ = [],
    _ = _,
    _ = _(_),
    _ = _ ?? Number.MAX_VALUE;
  for (; _;) {
    let _ = _(_);
    _ ||= _(_);
    let _ = _(_),
      _ = _(_),
      _ = _(_, _),
      _ = _(_),
      _ = {
        element: _,
        left: 0,
        top: 0,
      };
    if (
      (_(
        `Checking scroll div`,
        _,
        `scroll y:${_.scrollTop} of ${_.MaxScrollTop()}, x:${_.scrollLeft} of ${_.MaxScrollLeft()}, adjusted =>`,
        _,
        `target => `,
        _,
      ),
      (!_ || _ == `y`) &&
        _(_, `y`) &&
        ((_.top = _(_, _, _, `y`)),
        (_.top = _(_.top, -_.scrollTop, _.MaxScrollTop() - _.scrollTop)),
        _ &&
          ((_.top = Math.min(_, Math.abs(_.top)) * (_.top < 0 ? -1 : 1)),
          (_ -= Math.abs(_.top))),
        _(`- checked y: ${_.top}`)),
      (!_ || _ == `x`) &&
        _(_, `x`) &&
        ((_.left = _(_, _, _, `x`)),
        (_.left = _(_.left, -_.scrollLeft, _.MaxScrollLeft() - _.scrollLeft)),
        _ &&
          ((_.left = Math.min(_, Math.abs(_.left)) * (_.left < 0 ? -1 : 1)),
          (_ -= Math.abs(_.left))),
        _(`- checked x: ${_.left}`)),
      _.push(_),
      (_ && !_) || !(`ownerDocument` in _))
    )
      break;
    let _ = window.getComputedStyle(_);
    if (_.position === `fixed` || _.position === `sticky`) break;
    ((_ = _),
      (_ = {
        top: _.top - _.top,
        right: _.right - _.left,
        bottom: _.bottom - _.top,
        left: _.left - _.left,
      }));
  }
  let _ = !1;
  for (let _ of _) {
    if (_(_.left) && _(_.top)) continue;
    let _ = _(_.element),
      _ = _.scrollTop + _.top,
      _ = _.scrollLeft + _.left;
    ((_ = _(_, 0, _.MaxScrollLeft())),
      (_ = _(_, 0, _.MaxScrollTop())),
      !(_(_.scrollLeft - _) && _(_.scrollTop - _)) &&
        (_.scrollTo({
          left: _,
          top: _,
          behavior: _,
        }),
        (_ ||= (_(`Scrolling:`), !0)),
        _(`- ${_.top},${_.left} => ${_}, ${_}, behavior: ${_}`, _.element)));
  }
}
var _ = class {
  m_element;
  m_fnOriginalScrollTo;
  m_window;
  m_scrollTopTarget = void 0;
  m_scrollLeftTarget = void 0;
  m_animation = void 0;
  constructor(_) {
    `ownerDocument` in _
      ? ((this.m_element = _),
        (this.m_fnOriginalScrollTo = _.scrollTo),
        (this.m_element.scrollTo = (_, _) => {
          typeof _ == `number`
            ? this.scrollTo({
                left: _,
                top: _,
              })
            : this.scrollTo(_);
        }))
      : ((this.m_window = _), (this.m_element = _.document.documentElement));
  }
  ResetScrollState() {
    ((this.m_scrollTopTarget = void 0),
      (this.m_scrollLeftTarget = void 0),
      this.m_window || (this.m_element.style.scrollSnapType = ``));
  }
  scrollTo(_) {
    if (_?.behavior != `smooth`)
      ((this.m_animation &&= (this.m_animation.Cancel(), void 0)),
        this.m_window
          ? this.m_window.scrollTo(_)
          : this.m_fnOriginalScrollTo?.apply(this.m_element, [_]),
        this.ResetScrollState());
    else {
      let _ = _.left ?? this.scrollLeft,
        _ = _.top ?? this.scrollTop,
        _ = `sine`;
      if (
        (this.m_animation && (this.m_animation.Cancel(), (_ = `linear`)),
        Math.max(
          Math.abs(this.currentScrollTop - _),
          Math.abs(this.currentScrollLeft - _),
        ) > 0)
      ) {
        let _ = {
          msDuration: 200,
          timing: _,
          onComplete: this.ResetScrollState,
        };
        if (this.m_window) {
          let _ = this.currentScrollLeft,
            _ = this.currentScrollTop;
          this.m_animation = new _(this.m_window, _, (_) => {
            this.m_window?.scrollTo({
              left: _ + (_ - _) * _,
              top: _ + (_ - _) * _,
              behavior: `auto`,
            });
          });
        } else
          ((this.m_element.style.scrollSnapType = `initial`),
            (this.m_animation = new _(
              this.m_element,
              {
                scrollTop: _,
                scrollLeft: _,
              },
              _,
            )));
        ((this.m_scrollLeftTarget = _),
          (this.m_scrollTopTarget = _),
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
_([_], _.prototype, `ResetScrollState`, null);
var _ = new WeakMap();
function _(_) {
  let _ = _.get(_);
  return (_ || ((_ = new _(_)), _.set(_, _)), _);
}
function _(_) {
  let _ = _.get(_);
  return _
    ? {
        scrollLeft: _.scrollLeft,
        scrollTop: _.scrollTop,
      }
    : {
        scrollLeft: _.scrollLeft,
        scrollTop: _.scrollTop,
      };
}
var _ = new _(`FocusNavigationMovement`),
  _ = _.Debug,
  _ = (function (_) {
    return (
      (_[(_.NONE = 0)] = `NONE`),
      (_[(_.COLUMN = 1)] = `COLUMN`),
      (_[(_.ROW = 2)] = `ROW`),
      (_[(_.COLUMN_REVERSE = 3)] = `COLUMN_REVERSE`),
      (_[(_.ROW_REVERSE = 4)] = `ROW_REVERSE`),
      (_[(_.GRID = 5)] = `GRID`),
      (_[(_.GEOMETRIC = 6)] = `GEOMETRIC`),
      _
    );
  })({}),
  _ = (function (_) {
    return (
      (_[(_.FIRST = 0)] = `FIRST`),
      (_[(_.LAST = 1)] = `LAST`),
      (_[(_.MAINTAIN_X = 2)] = `MAINTAIN_X`),
      (_[(_.MAINTAIN_Y = 3)] = `MAINTAIN_Y`),
      (_[(_.PREFERRED_CHILD = 4)] = `PREFERRED_CHILD`),
      _
    );
  })({}),
  _ = (function (_) {
    return (
      (_[(_.Standard = 0)] = `Standard`),
      (_[(_.NoTransform = 1)] = `NoTransform`),
      (_[(_.NoTransformSparseContent = 2)] = `NoTransformSparseContent`),
      _
    );
  })({}),
  _ = (function (_) {
    return (
      (_[(_.INVALID = 0)] = `INVALID`),
      (_[(_.FORWARD = 1)] = `FORWARD`),
      (_[(_.BACKWARD = 2)] = `BACKWARD`),
      _
    );
  })({}),
  _ = class _ {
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
    m_Focused = _(!1);
    m_FocusWithin = _(!1);
    m_ActionDescriptionsChangedCallbackList = new _();
    m_FocusableIfEmptyAncestor = null;
    m_rgNavigationHandlers = [];
    m_rgFocusHandlers = [];
    constructor(_, _, _) {
      ((this.m_Tree = _),
        (this.m_Parent = _),
        (this.m_FocusRing = _),
        (this.m_nDepth = _ ? _.m_nDepth + 1 : 0));
    }
    CreateHandle() {
      return new _(this);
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
    SetProperties(_) {
      let _ = !_(
          this.m_Properties?.actionDescriptionMap,
          _?.actionDescriptionMap,
          _,
        ),
        _ = this.m_Properties?.focusableIfEmpty,
        _ = this.m_Properties?.noFocusRing;
      ((this.m_Properties = _ || {}),
        _ && this.m_ActionDescriptionsChangedCallbackList.Dispatch(),
        this.m_Properties.focusableIfEmpty && !_
          ? this.PropagateFocusableIfEmptyAncestorToDescendants(this)
          : !this.m_Properties.focusableIfEmpty &&
            _ &&
            this.PropagateFocusableIfEmptyAncestorToDescendants(
              this.m_FocusableIfEmptyAncestor,
            ),
        this.m_Properties.noFocusRing && !_ && this.BHasFocus()
          ? this.m_FocusRing?.OnBlur(_.APPLICATION, this, this)
          : !this.m_Properties.noFocusRing &&
            _ &&
            this.BHasFocus() &&
            this.m_FocusRing?.OnFocus(_.APPLICATION, this, this),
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
      let _ = this.m_element;
      return this.m_Properties?.focusRingSizeElementID
        ? (_?.ownerDocument?.getElementById(
            this.m_Properties.focusRingSizeElementID,
          ) ?? _)
        : _;
    }
    GetBoundingRectForFocusRing() {
      return this.GetElementForFocusRingMeasure()?.getBoundingClientRect();
    }
    GetBorderRadiusForFocusRing() {
      if (!this.m_Properties?.focusRingHasBorderRadius) return;
      let _ = this.GetElementForFocusRingMeasure();
      if (!_) return;
      let _ = _.ownerDocument?.defaultView?.getComputedStyle(_);
      if (_)
        return {
          borderTopLeftRadius: _.borderTopLeftRadius,
          borderTopRightRadius: _.borderTopRightRadius,
          borderBottomRightRadius: _.borderBottomRightRadius,
          borderBottomLeftRadius: _.borderBottomLeftRadius,
        };
    }
    SetHasFocus(_) {
      this.m_Focused.Set(_);
    }
    SetFocusWithin(_) {
      this.m_FocusWithin.Set(_) &&
        this.m_Properties?.onFocusWithin &&
        this.m_Properties.onFocusWithin(_);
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
    BuildConsolidatedActionDescriptionMap(_) {
      let _ = this.m_Properties?.actionDescriptionMap;
      if (_)
        for (let _ in _) {
          let _ = _;
          _[_] === void 0 && (_[_] = _[_]);
        }
      return this.m_Parent
        ? this.m_Parent.BuildConsolidatedActionDescriptionMap(_)
        : this.m_Tree.GetParentEmbeddedNavTree()
          ? this.m_Tree
              .GetParentEmbeddedNavTree()
              .Root.BuildConsolidatedActionDescriptionMap(_)
          : _;
    }
    AddChild(_) {
      (this.m_rgChildren.push(_),
        (this.m_bChildrenSorted = !1),
        this.m_element && this.RegisterDOMEvents(),
        this.m_Properties?.focusableIfEmpty
          ? _.SetFocusableIfEmptyAncestor(this)
          : this.m_FocusableIfEmptyAncestor &&
            _.SetFocusableIfEmptyAncestor(this.m_FocusableIfEmptyAncestor),
        this.m_bMounted &&
          _.BFocusWithin() &&
          (_(
            (!this.m_ActiveChild || this.m_ActiveChild == _) &&
              this.BFocusWithin(),
            `Invalid focus state in AddChild`,
          ),
          this.SetActiveChild(this.m_rgChildren.length - 1)));
    }
    OnMount(_) {
      ((this.m_element = _),
        this.m_Parent
          ? this.m_Parent.AddChild(this)
          : _(this == this.m_Tree.Root, `Only root should have no parent`),
        (this.m_bMounted = !0),
        this.RegisterDOMEvents());
      let _ =
          this.m_FocusableIfEmptyAncestor &&
          this.m_FocusableIfEmptyAncestor.BHasFocus(),
        _ = this.m_Properties?.autoFocus || _;
      if (this.BWantsAutoFocus() || _) {
        let _ = -1;
        (this.m_rgChildren.length &&
          (this.EnsureChildrenSorted(),
          (_ = this.m_rgChildren.findIndex((_) => _.BWantsAutoFocus()))),
          (this.m_Properties?.autoFocus || _ || _ !== -1) &&
            (this.SetActiveChild(_),
            !this.m_Parent || this.m_Parent.m_element
              ? _
                ? this.m_Tree.DeferredFocus.BHasQueuedFocusNode() ||
                  this.m_Tree.DeferredFocus.RequestFocus(
                    this.m_FocusableIfEmptyAncestor,
                    {
                      bFocusDescendant: !0,
                    },
                  )
                : this.Tree.DeferredFocus.RequestFocus(this)
              : (this.m_Parent.m_bAutoFocusChild = !0)));
      } else if (this.m_rgChildren.length) {
        let _ = this.m_rgChildren.findIndex((_) => _.BFocusWithin());
        _ != -1 &&
          (this.SetActiveChild(_),
          _(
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
      let _ = this.Tree.DeferredFocus.BIsQueuedFocusNode(this);
      ((this.BHasFocus() || _) &&
        (_(
          `The focused node is unmounting, ${this.m_FocusableIfEmptyAncestor ? `will transfer to retain focus ancestor` : `will blur`}.`,
        ),
        _ && this.Tree.DeferredFocus.RequestFocus(null),
        this.m_FocusableIfEmptyAncestor
          ? this.m_FocusableIfEmptyAncestor.OnFocusedDecendantRemoved(this)
          : this.BHasFocus() && this.m_Tree.TransferFocus(_.APPLICATION, null)),
        this.UnregisterDOMEvents(),
        this.m_Parent
          ? this.m_Parent.RemoveChild(this)
          : _(this == this.m_Tree.Root, `Only root should have no parent`));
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
          _(this.m_element, this.OnNavigationEvent),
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
    RemoveChild(_) {
      let _ = this.m_rgChildren.indexOf(_);
      (_(_ !== -1, `Child was not found to remove`),
        _ !== -1 &&
          (this.m_ActiveChild == _ && (this.m_ActiveChild = void 0),
          this.m_rgChildren.splice(_, 1)));
    }
    UnregisterDOMEvents() {
      (this.m_rgNavigationHandlers.forEach((_) => _()),
        (this.m_rgNavigationHandlers = []),
        this.m_rgFocusHandlers.forEach((_) => _()),
        (this.m_rgFocusHandlers = []));
    }
    GetActiveDescendant() {
      let _ = this.GetActiveChild();
      return _ ? _.GetActiveDescendant() : this;
    }
    IsValidChildIndex(_) {
      return _ >= 0 && _ < this.m_rgChildren.length;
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
    EnsureChildrenSorted(_ = !1) {
      (!this.m_bChildrenSorted || _) &&
        (this.m_rgChildren.sort((_, _) => {
          let _ = _.m_element,
            _ = _.m_element;
          if (!_ || !_.isConnected) return !_ || !_.isConnected ? 0 : 1;
          if (!_ || !_.isConnected) return -1;
          let _ = _.compareDocumentPosition(_);
          return _ & Node.DOCUMENT_POSITION_PRECEDING
            ? 1
            : _ & Node.DOCUMENT_POSITION_FOLLOWING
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
      let _ = this.GetActiveChild();
      return _ ? _.GetLastFocusElement() : this.m_element;
    }
    OnDOMFocus(_) {
      if (!this.BHasFocus()) {
        if (this.GetFocusable() == `children`) {
          let _ = this.FindFocusableDescendant();
          if (_ && _ !== this) {
            (_(
              `Browser gave node focus but we are marked focusableIfEmpty, transfering focus to descendant.`,
              this.m_element,
              _.m_element,
            ),
              this.m_Tree.TransferFocus(_.BROWSER, _));
            return;
          }
        }
        this.m_Tree.TransferFocus(_.BROWSER, this);
      }
    }
    OnDOMBlur(_) {
      this.BHasFocus() &&
        this.m_element?.ownerDocument.hasFocus() &&
        this.m_Tree.TransferFocus(_.BROWSER, null);
    }
    UpdateParentActiveChild() {
      this.m_Parent &&
        (this.m_Parent.SetActiveChild(this),
        this.m_Parent.UpdateParentActiveChild());
    }
    GetFocusable() {
      let {
        focusable: _,
        focusableIfEmpty: _,
        childFocusDisabled: _,
        fnCanTakeFocus: _,
      } = this.m_Properties;
      return !this.m_bMounted || (_ && !_(this))
        ? `none`
        : _ || (_ && (_ || this.m_rgChildren.length == 0))
          ? `self`
          : !_ && this.m_rgChildren.length
            ? `children`
            : `none`;
    }
    BTakeFocus(_, _) {
      let _ = this.FindFocusableNode(_);
      return this.InternalFocusDescendant(_, _, _);
    }
    FindFocusableNode(_, _) {
      switch (this.GetFocusable()) {
        case `none`:
          return null;
        case `self`:
          return this;
        case `children`:
          return this.FindFocusableDescendant(_, _);
      }
    }
    BChildTakeFocus(_, _) {
      let _ = this.FindFocusableDescendant(_);
      return this.InternalFocusDescendant(_, _, _);
    }
    BFocusFirstChild(_) {
      let _ = this.FindNextFocusableChildInDirection(-1, 1, _.INVALID);
      return this.InternalFocusDescendant(_, _);
    }
    BFocusLastChild(_) {
      let _ = this.FindNextFocusableChildInDirection(
        this.m_rgChildren.length,
        2,
        _.INVALID,
      );
      return this.InternalFocusDescendant(_, _);
    }
    FindFocusableDescendant(_, _) {
      let _ = _(_),
        { focusableIfEmpty: _, childFocusDisabled: _ } =
          this.m_Properties ?? {};
      if (_) return null;
      if (this.m_rgChildren.length) {
        this.EnsureChildrenSorted();
        let { navEntryPreferPosition: _, resetNavOnEntry: _ } =
            this.m_Properties ?? {},
          _ = this.GetActiveChildIndex();
        _ && _ !== void 0 && (_ = -1);
        let _ = this.GetLayout();
        this.IsValidChildIndex(_) ||
          (_ =
            _ >= this.m_rgChildren.length || _ == 4 || _ == 3 || _ == 1
              ? this.m_rgChildren.length - 1
              : 0);
        let _, _;
        if (
          (_ == 2 ? (_ = `x`) : _ == 3 ? (_ = `y`) : _ == 6 && _ && (_ = _[_]),
          (_ || _) && _)
        ) {
          let _ = this.m_Tree.GetLastFocusedNode();
          if (_ || (_ && _ == _[_])) {
            let _ =
              _ ||
              this.AdjustRectForLastMovementOnTangentAxis(
                _.GetBoundingRect(),
                _,
              );
            (_(
              `Taking focus while preserving ${_ && _[_]} preserved: ${_} movement: ${_}, node:`,
              _,
            ),
              (_ = this.FindClosestFocusableNodeToRect(_, _)));
          } else if (_ != _[_]) {
            let _ = this.ComputeRelativeDirection(_, 5),
              _ = _ == 2 ? this.m_rgChildren.length : -1;
            _ = this.FindNextFocusableChildInDirection(_, _, _);
          }
        } else if (_ == 4) {
          let _ = this.m_rgChildren;
          for (; _.length;) {
            let _ = [];
            for (let _ of _) {
              if (
                ((_ = _.BWantsPreferredFocus()
                  ? _.FindFocusableNode(_)
                  : void 0),
                _)
              )
                return _;
              _.push(..._.m_rgChildren);
            }
            _ = _;
          }
        } else
          _ == 1 && (_ = this.FindNextFocusableChildInDirection(_ + 1, 2, _));
        return (
          (_ ||= this.FindNextFocusableChildInDirection(_ - 1, 1, _)),
          (_ ||= this.FindNextFocusableChildInDirection(_, 2, _)),
          _ || (_ ? this : null)
        );
      }
      return null;
    }
    BVisibleChildTakeFocus(_) {
      let _ = this.Element?.ownerDocument?.defaultView ?? window,
        _ = {
          top: 0,
          left: 0,
          right: _.innerWidth,
          bottom: _.innerHeight,
        },
        _ = _(this, _);
      return (
        _(
          `Focusing visible child, best child match is ${_?.child?.Element?.className} - ${JSON.stringify(_?.visibility)}`,
        ),
        _ ? _.child.BTakeFocus(_) : !1
      );
    }
    GetLayout() {
      return this.m_Properties?.layout
        ? this.m_Properties.layout
        : this.m_rgChildren.length < 2
          ? 0
          : _(this.m_element);
    }
    OnNavigationEvent(_) {
      let _ = _.detail.button;
      if (this.BTryInternalNavigation(_, _.detail.is_repeat ?? !1)) return !0;
      let {
          onMoveUp: _,
          onMoveRight: _,
          onMoveDown: _,
          onMoveLeft: _,
        } = this.m_Properties ?? {},
        _ = !1;
      switch (_) {
        case _.DIR_UP:
          _ && (_ = _(_.detail, this));
          break;
        case _.DIR_RIGHT:
          _ && (_ = _(_.detail, this));
          break;
        case _.DIR_DOWN:
          _ && (_ = _(_.detail, this));
          break;
        case _.DIR_LEFT:
          _ && (_ = _(_.detail, this));
      }
      return _;
    }
    InternalFocusDescendant(_, _, _) {
      return _ ? (this.m_Tree.TransferFocus(_, _, _, !1), !0) : !1;
    }
    BHasFocusableChildInDirection(_, _) {
      let _ = this.FindNextFocusableChild(_);
      if (_ && _) {
        let _ = _.GetWrappedTree();
        if (_ && _.GetExcludeFromScrollRegionSearch()) return !1;
        for (let _ = _; _ && _ != this; _ = _.m_Parent)
          if (_.m_Properties?.excludeFromScrollRegionSearch) return !1;
      }
      return !!_;
    }
    HasMovementHandler(_) {
      switch (_) {
        case _.DIR_UP:
          return !!this.m_Properties?.onMoveUp;
        case _.DIR_DOWN:
          return !!this.m_Properties?.onMoveDown;
        case _.DIR_LEFT:
          return !!this.m_Properties?.onMoveLeft;
        case _.DIR_RIGHT:
          return !!this.m_Properties?.onMoveRight;
      }
      return !1;
    }
    FindNextFocusableChild(_) {
      let _ = this.GetLayout(),
        _ = this.ComputeRelativeDirection(_, _);
      if (_ == 0 || (this.m_Properties?.focusable && this.BHasFocus()))
        return null;
      if ((this.EnsureChildrenSorted(!0), _ == 5))
        return this.FindNextFocusableChildInGrid(
          this.GetActiveChildIndex(),
          _,
          _,
        );
      if (_ == 6) return this.FindNextFocusableChildGeometric(_, _);
      let _ = this.GetActiveChildIndex();
      return (
        this.IsValidChildIndex(_) ||
          (_ = _ == 1 ? -1 : this.m_rgChildren.length),
        this.FindNextFocusableChildInDirection(_, _, _)
      );
    }
    BTryInternalNavigation(_, _) {
      _(
        `Handling navigation event ${_[_]} - ${_[this.GetLayout()]}`,
        this.m_element,
      );
      let _ = this.FindNextFocusableChild(_);
      if (!_) return !1;
      let _ = _(_),
        _ = this.ComputeRelativeDirection(_, this.GetLayout());
      if (this.GetScrollIntoViewType() == 2 || _.GetScrollIntoViewType() == 2) {
        let _ = _.Element?.ownerDocument.defaultView;
        if (_) {
          let _ = (_ == `y` ? _.innerHeight : _.innerWidth) / (_ ? 4.5 : 3.33),
            _ = _(_.Element),
            _ = !1;
          if (
            (_ == `y`
              ? _ == 1
                ? (_ = _.top > _.innerHeight && _.bottom > _.innerHeight + _)
                : _ == 2 && (_ = _.bottom < 0 && _.top < -_)
              : _ == `x` &&
                (_ == 1
                  ? (_ = _.left > _.innerWidth && _.right > _.innerWidth + _)
                  : _ == 2 && (_ = _.right < 0 && _.left < -_)),
            _)
          )
            return (
              _(`Element too far away, scrolling ${_} on ${_} axis `),
              _(_.Element, _.Element, `smooth`, _, _),
              !0
            );
        }
      }
      return (this.m_Tree.TransferFocus(_.GAMEPAD, _, _), !0);
    }
    GetScrollIntoViewType() {
      return this.m_Properties?.scrollIntoViewType !== void 0 &&
        this.m_Properties?.scrollIntoViewType !== null
        ? this.m_Properties.scrollIntoViewType
        : this.m_Parent
          ? this.m_Parent.GetScrollIntoViewType()
          : 0;
    }
    GetRelativeDirection(_) {
      return this.ComputeRelativeDirection(_, this.GetLayout());
    }
    ComputeRelativeDirection(_, _) {
      let _ = _ == 4 || _ == 3;
      switch (_) {
        case 2:
        case 4:
          switch (_) {
            case _.DIR_LEFT:
              return _ ? 1 : 2;
            case _.DIR_RIGHT:
              return _ ? 2 : 1;
            default:
              return 0;
          }
        case 1:
        case 3:
          switch (_) {
            case _.DIR_UP:
              return _ ? 1 : 2;
            case _.DIR_DOWN:
              return _ ? 2 : 1;
            default:
              return 0;
          }
        case 5:
        case 6:
          switch (_) {
            case _.DIR_LEFT:
            case _.DIR_UP:
              return _ ? 1 : 2;
            case _.DIR_RIGHT:
            case _.DIR_DOWN:
              return _ ? 2 : 1;
            default:
              return 0;
          }
        default:
          return 0;
      }
    }
    AdvanceIndex(_, _) {
      return _ + (_ == 1 ? 1 : -1);
    }
    FindNextFocusableChildInDirection(_, _, _) {
      let _ = _ == 1 ? 1 : -1;
      for (let _ = _ + _; _ >= 0 && _ < this.m_rgChildren.length; _ += _) {
        let _ = this.m_rgChildren[_].FindFocusableNode(_);
        if (_) return _;
      }
      return null;
    }
    ScanChildren(_, _, _) {
      let _ = _ == 1 ? 1 : -1;
      for (let _ = _; _ >= 0 && _ < this.m_rgChildren.length; _ += _)
        if (_(this.m_rgChildren[_], _)) return _;
      return -1;
    }
    FindNextFocusableChildInGrid(_, _, _) {
      let _ = _ == _.DIR_UP || _ == _.DIR_DOWN,
        _ = this.GetLastFocusElement();
      if (!_ || _ == this.m_element)
        return (
          _(
            !1,
            `No active child for grid navigation`,
            this.m_iLastActiveChildIndex,
            this.m_rgChildren.length,
            _,
          ),
          this.FindFocusableDescendant(_)
        );
      let _ = this.GetActiveDescendant().GetBoundingRect();
      if (
        ((_ == _.DIR_UP || _ == _.DIR_DOWN) &&
          (_ = this.AdjustRectForLastMovementOnTangentAxis(_, `y`)),
        _)
      ) {
        let _ = _;
        for (; _ != -1;) {
          let _ = this.ScanChildren(
            this.AdvanceIndex(_, _),
            _,
            (_) => !_(`y`, _, _.GetBoundingRect()),
          );
          if (_ != -1) {
            let _ = this.m_rgChildren[_].GetBoundingRect(),
              _ = this.FindClosestChildInNextAxiallyAlignedSet(
                `x`,
                _,
                _,
                _,
                _,
                _,
              );
            if (_) return _;
          }
          _ = _;
        }
      } else {
        let _ = _ == 1 ? 1 : -1;
        for (
          let _ = this.AdvanceIndex(_, _);
          _ >= 0 && _ < this.m_rgChildren.length;
          _ += _
        ) {
          let _ = this.m_rgChildren[_];
          if (!_(`y`, _, _.GetBoundingRect())) return null;
          let _ = _.FindFocusableNode(_);
          if (_) return _;
        }
      }
      return null;
    }
    FindNextFocusableChildGeometric(_, _) {
      let _ = this.GetLastFocusElement();
      if (!_ || _ == this.m_element)
        return (
          _(
            !1,
            `No active child for geometric navigation`,
            this.m_iLastActiveChildIndex,
            this.m_rgChildren.length,
            _,
          ),
          this.FindFocusableDescendant(_)
        );
      let _ = _(_);
      if (!_) return null;
      let _ = this.AdjustRectForLastMovementOnTangentAxis(
        this.GetActiveDescendant().GetBoundingRect(),
        _,
      );
      return this.FindClosetChildInDirection(_, _, _, _);
    }
    AdjustRectForLastMovementOnTangentAxis(_, _) {
      let _ = this.m_Tree.GetLastFocusedMovementRect(_[_]);
      return _
        ? _ == `x`
          ? {
              left: _.left,
              right: _.right,
              top: _.top,
              bottom: _.bottom,
            }
          : {
              left: _.left,
              right: _.right,
              top: _.top,
              bottom: _.bottom,
            }
        : _;
    }
    FindClosestFocusableNodeToRect(_, _) {
      let _ = _(_),
        _ = _ && _[_],
        _ = [];
      for (let _ of this.m_rgChildren) {
        let _ = _.GetBoundingRect();
        if (_) {
          let _ = _(_, _),
            _ = _ ? _(_, _, _) : 0;
          _.push({
            child: _,
            overlap: _,
            dist: _,
          });
        }
      }
      _.sort((_, _) =>
        _.dist == _.dist ? _.overlap - _.overlap : _.dist - _.dist,
      );
      for (let { child: _ } of _) {
        let _ = _.FindFocusableNode(_, _);
        if (_) return _;
      }
      return null;
    }
    FindClosetChildInDirection(_, _, _, _) {
      _(
        `Find child closest to rect, rect is at left ${_.left} top ${_.top} right ${_.right} bottom ${_.bottom}`,
      );
      let _ = _(_, _),
        _ = [];
      for (let _ of this.m_rgChildren) {
        let _ = _.GetBoundingRect();
        if (_) {
          let _ = _(_, _),
            _;
          ((_ = _ == 1 ? _.min - _.max : _.min - _.max),
            _ >= 0 &&
              _.push({
                child: _,
                overlap: _(_[_], _, _),
                dist: _,
              }));
        }
      }
      if (
        (_.sort((_, _) => {
          if (_.overlap) {
            if (!_.overlap) return -1;
          } else if (_.overlap) return 1;
          return _.dist - _.dist || _.overlap - _.overlap;
        }),
        _.IsDebugEnabled())
      ) {
        let _ = _.slice(0, 3).map(
          ({ dist: _, overlap: _, child: _ }) =>
            `[ node: ${_.m_element?.className} dist: ${_} overlap: ${_} ]`,
        );
        _(`Found nodes on axis, top 3 (of ${_.length}: ${_.join(`, `)}`);
      }
      for (let { child: _ } of _) {
        let _ = _.FindFocusableNode(_, _);
        if (_) return _;
      }
      return null;
    }
    FindClosestChildInNextAxiallyAlignedSet(_, _, _, _, _, _) {
      (!_ || _ < 0) && (_ = 0);
      let _ = [];
      if (!_) return null;
      let _ = _(_);
      (this.ScanChildren(_, _, (_) => {
        let _ = _.GetBoundingRect();
        return _
          ? _ && !_(_[_], _, _)
            ? !0
            : (_.push({
                child: _,
                overlap: _(_, _, _),
                dist: _(_, _, _),
              }),
              !1)
          : !1;
      }),
        _ == 2 && _.reverse(),
        _.sort((_, _) => {
          let _ = _.overlap - _.overlap;
          return _ == 0 ? _.dist - _.dist : _;
        }));
      for (let { child: _ } of _) {
        let _ = _.FindFocusableNode(_, _);
        if (_) return _;
      }
      return null;
    }
    GetChildren() {
      return (
        this.EnsureChildrenSorted(),
        [this.m_rgChildren, this.m_iLastActiveChildIndex]
      );
    }
    SetActiveChild(_) {
      _ instanceof _
        ? (this.EnsureChildrenSorted(),
          (this.m_ActiveChild = _),
          (this.m_iLastActiveChildIndex = this.m_rgChildren.indexOf(_)))
        : (this.IsValidChildIndex(_) &&
            (this.m_ActiveChild = this.m_rgChildren[_]),
          (this.m_iLastActiveChildIndex = _));
    }
    GetDepth() {
      return this.m_nDepth;
    }
    SetFocusableIfEmptyAncestor(_) {
      ((this.m_FocusableIfEmptyAncestor = _),
        this.m_Properties?.focusableIfEmpty ||
          this.PropagateFocusableIfEmptyAncestorToDescendants(_));
    }
    PropagateFocusableIfEmptyAncestorToDescendants(_) {
      for (let _ = 0; _ < this.m_rgChildren.length; _++)
        this.m_rgChildren[_].SetFocusableIfEmptyAncestor(_);
    }
    OnFocusedDecendantRemoved(_) {
      this.m_Tree.DeferredFocus.RequestFocus(this, {
        bFocusDescendant: !0,
      });
    }
    SetDOMFocusAndScroll(_, _, _, _) {
      (this.UpdateParentActiveChild(),
        this.m_Tree.OnChildActivated(_),
        this.m_Tree.BIsActiveFocus()
          ? (_(
              !this.m_Tree.BUseVirtualFocus(),
              `Virtual focus tree should not have browser focus`,
            ),
            this.m_element?.focus({
              preventScroll: !0,
            }))
          : this.m_Tree.BUseVirtualFocus() ||
            _(
              `Didn't move focus to element as tree ${this.m_Tree._} is not active focus tree`,
            ),
        this.m_Tree.BIsActive() && _(this, _, _, _, _));
    }
  };
(_([_], _.prototype, `OnDOMFocus`, null),
  _([_], _.prototype, `OnDOMBlur`, null),
  _([_], _.prototype, `OnNavigationEvent`, null));
var _ = class {
  m_node;
  m_History;
  m_StateHistory;
  constructor(_) {
    this.m_node = _;
  }
  TakeFocus(_) {
    return this.m_node.BTakeFocus(_ ? _.GAMEPAD : _.APPLICATION, _);
  }
  ParentTakeFocus(_) {
    this.m_node.Parent?.BTakeFocus(_ ? _.GAMEPAD : _.APPLICATION, _);
  }
  ChildTakeFocus(_) {
    return this.m_node.BChildTakeFocus(_ ? _.GAMEPAD : _.APPLICATION, _);
  }
  FocusVisibleChild(_) {
    return this.m_node.BVisibleChildTakeFocus(_);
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
    ((this.m_History ||= new _(this.m_node)), this.m_History.PushState());
  }
  PopState(_ = 0) {
    this.m_History && this.m_History.PopState(_);
  }
  SaveState(_) {
    ((this.m_StateHistory ||= new _(this.m_node)),
      this.m_StateHistory.SaveState(_));
  }
  RestoreState(_, _ = 0) {
    return this.m_StateHistory ? this.m_StateHistory.RestoreState(_, _) : !1;
  }
  GetFocusSnapshot() {
    return _(this.m_node);
  }
  RestoreFocusSnapshot(_, _ = 0) {
    return _(this.m_node, _, _);
  }
  NavTree() {
    return this.m_node.Tree;
  }
  Node() {
    return this.m_node;
  }
};
function _(_, _, _, _ = 0.001) {
  return _ == `x`
    ? _.right > _.left + _ && _.left + _ < _.right
    : _ == `y`
      ? _.bottom > _.top + _ && _.top + _ < _.bottom
      : (_(!1, `Invalid axis ${_}`), !1);
}
function _(_, _, _) {
  let _;
  return (
    _ == `x`
      ? (_ = Math.min(_.right, _.right) - Math.max(_.left, _.left))
      : _ == `y`
        ? (_ = Math.min(_.bottom, _.bottom) - Math.max(_.top, _.top))
        : (_(!1, `Invalid axis ${_}`), (_ = 0)),
    _ < 0 ? 0 : _
  );
}
function _(_, _) {
  return _ == `x`
    ? {
        min: _.left,
        max: _.right,
      }
    : {
        min: _.top,
        max: _.bottom,
      };
}
function _(_, _, _) {
  let _ = _[_],
    _ = _(_, _);
  return _ < _.min ? _.min - _ : _ > _.max ? _ - _.max : 0;
}
function _(_) {
  return {
    _: _.left,
    _: _.top,
  };
}
var _ = {
  OnBlur: () => {},
  OnFocus: () => {},
  OnFocusChange: () => {},
  OnForceMeasureFocusRing: () => {},
};
function _(_) {
  if (!_) return _.NONE;
  let _ = _.ownerDocument.defaultView,
    _ = _.getComputedStyle(_);
  if (_.display == `flex`)
    switch (_.flexDirection) {
      case `row`:
        return _.flexWrap == `wrap` ? _.GRID : _.ROW;
      case `row-reverse`:
        return _.ROW_REVERSE;
      case `column`:
        return _.COLUMN;
      case `column-reverse`:
        return _.COLUMN_REVERSE;
    }
  else if (_.display == `grid`)
    return _.gridTemplateAreas === `none` ? _.GRID : _.GEOMETRIC;
  else if (_.childElementCount > 0) {
    let _ = _.getComputedStyle(_.firstElementChild),
      _ = _.float;
    if (
      (_ === `inline-start`
        ? ((_ = `left`), _.direction === `rtl` && (_ = `right`))
        : _ === `inline-end` &&
          ((_ = `right`), _.direction === `rtl` && (_ = `left`)),
      _ === `left`)
    )
      return _.ROW;
    if (_ === `right`) return _.ROW_REVERSE;
    if (_.display === `inline` || _.display === `inline-block`) return _.GRID;
  }
  return _.COLUMN;
}
function _(_) {
  switch (_) {
    case _.DIR_UP:
    case _.DIR_DOWN:
      return `y`;
    case _.DIR_LEFT:
    case _.DIR_RIGHT:
      return `x`;
    default:
      return;
  }
}
function _(_) {
  if (!_) return _.NONE;
  switch (_) {
    case `column`:
      return _.COLUMN;
    case `column-reverse`:
      return _.COLUMN_REVERSE;
    case `row`:
      return _.ROW;
    case `row-reverse`:
      return _.ROW_REVERSE;
    case `grid`:
      return _.GRID;
    case `geometric`:
      return _.GEOMETRIC;
    default:
      return (_(_, `Unhandled flow-children: ${_}`), _.NONE);
  }
}
function _(_) {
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
var _ = _.createContext(_);
function _(_, _) {
  let { onTextEntered: _, ..._ } = _,
    _ = _.useRef(null),
    _ = _.useRef({});
  Object.assign(_.current, {
    ..._,
    BIsElementValidForInput: () =>
      _.current && document.activeElement == _.current,
  });
  let _ = _(_.current),
    _ = _.useCallback(
      (_) => {
        (document.hasFocus() || document.activeElement != _.current) &&
          (_.currentTarget == _.current
            ? _.detail.focusedNode?.Element != _.current &&
              (_.BIsActive() || _.bInVR) &&
              _.DelayHideVirtualKeyboard()
            : console.warn(
                `keyboard got blur event, but it's not the active element`,
              ));
      },
      [_],
    ),
    _ = _.useCallback((_) => !_.bInVR && _.pointerType === `mouse`, [_]),
    _ = _.useCallback(
      (_) => {
        _(_) || _.ShowVirtualKeyboard();
      },
      [_, _],
    ),
    _ = _(
      (_) => {
        _.current = _;
        let _ = [];
        return (
          _ &&
            (_.addEventListener(`focus`, _.SetAsCurrentVirtualKeyboardTarget),
            _.push(() =>
              _.removeEventListener(
                `focus`,
                _.SetAsCurrentVirtualKeyboardTarget,
              ),
            ),
            _.addEventListener(`click`, _),
            _.push(() => _.removeEventListener(`click`, _)),
            _.push(_(_, _.ShowVirtualKeyboard)),
            _.push(_(_, _))),
          () => _.forEach((_) => _())
        );
      },
      [_, _, _],
    );
  return (
    _.useLayoutEffect(
      () => (
        _(_, {
          TakeFocusAndShowKeyboard: (_) => {
            let _ = _.current;
            _ &&
              (document.activeElement != _ && _.focus(),
              !(_ && _(_)) && _.ShowVirtualKeyboard());
          },
          HideVirtualKeyboard: () => {
            _.HideVirtualKeyboard();
          },
        }),
        () => _(_, null)
      ),
      [_, _, _],
    ),
    _
  );
}
function _(_) {
  let _ = _.useRef(void 0),
    _ = _.useContext(_);
  return ((_.current ||= _(_ || {})), _.current);
}
function _(_) {
  let {
    onEnterKeyPress: _,
    strEnterKeyLabel: _,
    onKeyboardNavOut: _,
    onKeyboardShow: _,
    onKeyboardFullyVisible: _,
    onTextEntered: _,
    BIsElementValidForInput: _,
    ..._
  } = _;
  return {
    virtualKeyboardProps: {
      onEnterKeyPress: _,
      strEnterKeyLabel: _,
      onKeyboardNavOut: _,
      onKeyboardShow: _,
      onKeyboardFullyVisible: _,
      onTextEntered: _,
      BIsElementValidForInput: _,
    },
    props: _,
  };
}
var _ = _.createContext(void 0);
function _() {
  return _.useContext(_);
}
var _ = _.createContext({
  focusNavWindow: null,
  bSupportsFocus: !0,
});
function _() {
  return _.useContext(_)?.focusNavWindow;
}
function _(_ = !0) {
  return _.useContext(_)?.bSupportsFocus ?? _;
}
_.forwardRef(function (_, _) {
  let {
      navID: _,
      onActivated: _,
      onDeactivated: _,
      navTreeRef: _,
      enabled: _,
      modal: _,
      virtualFocus: _,
      historyMode: _,
      parentEmbeddedNavTree: _,
      onGlobalButtonDown: _,
      disableFocusClasses: _,
      disabledRoot: _,
      excludeTreeFromScrollRegionSearch: _,
      "flow-children": _,
      ..._
    } = _,
    { elemProps: _, navOptions: _, gamepadEvents: _ } = _(_);
  return _()
    ? (0, _.jsx)(_, {
        navID: _,
        onActivated: _,
        onDeactivated: _,
        navTreeRef: _,
        enabled: _,
        modal: _,
        virtualFocus: _,
        historyMode: _,
        parentEmbeddedNavTree: _,
        onGlobalButtonDown: _,
        disableFocusClasses: _,
        disabledRoot: _,
        excludeTreeFromScrollRegionSearch: _,
        "flow-children": _,
        ..._,
        ..._,
        children: (0, _.jsx)(`div`, {
          ..._,
          ref: _,
        }),
      })
    : (0, _.jsx)(`div`, {
        ..._,
        ref: _,
      });
});
function _(_) {
  let {
      navID: _,
      onActivated: _,
      onDeactivated: _,
      navTreeRef: _,
      enabled: _ = !0,
      modal: _ = !1,
      virtualFocus: _ = !1,
      historyMode: _,
      children: _,
      parentEmbeddedNavTree: _,
      onGlobalButtonDown: _,
      disableFocusClasses: _ = !1,
      disabledRoot: _ = !1,
      excludeTreeFromScrollRegionSearch: _ = !1,
      "flow-children": _,
      ..._
    } = _,
    { elemProps: _, navOptions: _, gamepadEvents: _ } = _(_),
    { refDiv: _, tree: _ } = _({
      navID: _,
      parentEmbeddedNavTree: _,
      disabledRoot: _,
      enabled: _,
      onGlobalButtonDown: _,
      navTreeRef: _,
      virtualFocus: _,
      modal: _,
      historyMode: _,
      excludeTreeFromScrollRegionSearch: _,
    });
  (_(_.OnActivateCallbacks, _),
    _(_.OnDeactivateCallbacks, _),
    _(_, _, _),
    _.useLayoutEffect(() => {
      let _ = _(_);
      _.Root.SetProperties({
        ..._,
        layout: _,
      });
    }));
  let _ = _(_, _.props.ref);
  return (0, _.jsx)(_, {
    tree: _ ? null : _,
    disableFocusClasses: _ || _,
    children: (0, _.jsx)(_.Provider, {
      value: _ ? null : _.Root,
      children: _.cloneElement(_, {
        _: _,
        "data-react-nav-root": _,
        ref: _,
      }),
    }),
  });
}
function _(_) {
  let {
      navID: _,
      parentEmbeddedNavTree: _,
      disabledRoot: _,
      excludeTreeFromScrollRegionSearch: _,
      enabled: _,
      navTreeRef: _,
      onGlobalButtonDown: _,
      ..._
    } = _,
    _ = _(),
    _ = _() || _.GetDefaultContext(),
    _ = _.useContext(_),
    [_] = _.useState(() =>
      _.NewGamepadNavigationTree(_, _, _ ?? _?.Tree, {
        ..._,
        bIsEmbeddedInLegacyTree: !!_,
      }),
    ),
    _ = _.useRef(null);
  return (
    _.SetOnGlobalButtonDown(_),
    _.useEffect(() => _.RegisterNavigationItem(_.Root, _.current), [_, _]),
    _.useEffect(() => {
      _.SetIsEnabled(_);
    }, [_, _]),
    _.useEffect(() => {
      _.SetExcludeFromScrollRegionSearch(_);
    }, [_, _]),
    _.useEffect(() => {
      if (!_)
        return _.RegisterGamepadNavigationTree(
          _,
          _.current.ownerDocument.defaultView,
        );
    }, [_, _, _]),
    _.useEffect(() => (_(_, _), () => _(_, null)), [_, _]),
    {
      refDiv: _,
      tree: _,
    }
  );
}
var _ = _.createContext({
  bActiveTree: !1,
  bActiveTreeWithinWindow: !1,
  bDisableFocusClasses: !1,
  bIsMounted: !1,
});
function _(_) {
  let { tree: _, disableFocusClasses: _ = !1, children: _ } = _,
    [_, _] = _.useState(_?.BIsActive() || !1),
    [_, _] = _.useState(_?.BIsActiveWithinWindow() || !1),
    _ = _(_?.SubscribableIsMounted) ?? !1;
  _.useEffect(() => {
    if (!_) {
      (_(!1), _(!1));
      return;
    }
    (_(_.BIsActive()), _(_.BIsActiveWithinWindow()));
    let _ = _.OnActiveStateChangedCallbacks.Register(() => {
        (_(_.BIsActive()), _(_.BIsActiveWithinWindow()));
      }),
      _ = _.OnActiveWithinWindowChangedCallbacks.Register(() =>
        _(_.BIsActiveWithinWindow()),
      );
    return () => {
      (_.Unregister(), _.Unregister());
    };
  }, [_]);
  let _ = _.useMemo(
    () => ({
      bActiveTree: _,
      bActiveTreeWithinWindow: _,
      bDisableFocusClasses: _,
      bIsMounted: _,
    }),
    [_, _, _, _],
  );
  return (0, _.jsx)(_.Provider, {
    value: _,
    children: _,
  });
}
function _() {
  return _.useContext(_);
}
var _ = _.createContext(null),
  _ = _.createContext(_);
function _(_, _) {
  let _ = _.useRef(null);
  return (
    _ &&
      (!_.current || _.current.m_Parent != _) &&
      (_.current = _.Tree.CreateNode(_, _)),
    _.current
  );
}
function _(_) {
  let { navRef: _, ..._ } = _,
    _ = _.useRef(null),
    _ = (0, _.useContext)(_),
    _ = _(_, (0, _.useContext)(_));
  return (
    _.useLayoutEffect(() => {
      _ && _.SetProperties(_);
    }),
    _.useLayoutEffect(() => {
      if (!_) return;
      let _ = _.Tree.RegisterNavigationItem(_, _.current);
      return () => {
        _();
      };
    }, [_, _, _]),
    _.useLayoutEffect(() => {
      if (_ && _) return (_(_, _.CreateHandle()), () => _(_, null));
    }, [_, _]),
    {
      ref: _,
      node: _,
    }
  );
}
function _(_) {
  let _ = _.useRef(null),
    _ = _.useRef(null);
  return (
    _.useEffect(
      () => () => {
        _.current?.();
      },
      [],
    ),
    _.useCallback(
      (_) => {
        _.current !== _ &&
          ((_.current = _),
          _.current?.(),
          (_.current = null),
          _ &&
            (_.current = _(_, (_) =>
              !_ || _.GetFocusable() == `none`
                ? !1
                : _.BTakeFocus(void 0, _.detail.button),
            )));
      },
      [_],
    )
  );
}
function _(_) {
  let {
      onButtonDown: _,
      onButtonUp: _,
      onOKButton: _,
      onCancelButton: _,
      onSecondaryButton: _,
      onOptionsButton: _,
      onGamepadDirection: _,
      onGamepadFocus: _,
      onGamepadBlur: _,
      onMenuButton: _,
      onOKActionDescription: _,
      onCancelActionDescription: _,
      onSecondaryActionDescription: _,
      onOptionsActionDescription: _,
      onMenuActionDescription: _,
      actionDescriptionMap: _,
      ..._
    } = _,
    _ = {};
  return (
    _ !== void 0 && (_.onButtonDown = _),
    _ !== void 0 && (_.onButtonUp = _),
    _ !== void 0 && (_.onOKButton = _),
    _ !== void 0 && (_.onCancelButton = _),
    _ !== void 0 && (_.onSecondaryButton = _),
    _ !== void 0 && (_.onOptionsButton = _),
    _ !== void 0 && (_.onMenuButton = _),
    _ !== void 0 && (_.onGamepadDirection = _),
    _ !== void 0 && (_.onGamepadFocus = _),
    _ !== void 0 && (_.onGamepadBlur = _),
    {
      gamepadEvents: _,
      actionDescriptions: _({
        onOKActionDescription: _,
        onCancelActionDescription: _,
        onSecondaryActionDescription: _,
        onOptionsActionDescription: _,
        onMenuActionDescription: _,
        actionDescriptionMap: _,
      }),
      props: _,
    }
  );
}
function _(_) {
  let {
      autoFocus: _,
      preferredFocus: _,
      disableNavSounds: _,
      fnCanTakeFocus: _,
      childFocusDisabled: _,
      focusableIfEmpty: _,
      onFocusWithin: _,
      navKey: _,
      noFocusRing: _,
      focusRingSizeElementID: _,
      focusRingHasBorderRadius: _,
      focusable: _,
      navRef: _,
      actionDescriptionMap: _,
      onMoveUp: _,
      onMoveRight: _,
      onMoveDown: _,
      onMoveLeft: _,
      navEntryPreferPosition: _,
      scrollIntoViewWhenChildFocused: _,
      fnScrollIntoViewHandler: _,
      scrollIntoViewType: _,
      resetNavOnEntry: _,
      scrollRegionToStartOrEnd: _,
      excludeFromScrollRegionSearch: _,
      ..._
    } = _,
    { gamepadEvents: _, actionDescriptions: _, props: _ } = _(_);
  return {
    elemProps: _,
    navOptions: {
      autoFocus: _,
      preferredFocus: _,
      disableNavSounds: _,
      fnCanTakeFocus: _,
      childFocusDisabled: _,
      focusableIfEmpty: _,
      onFocusWithin: _,
      navKey: _,
      noFocusRing: _,
      focusRingSizeElementID: _,
      focusRingHasBorderRadius: _,
      focusable: _,
      navRef: _,
      onMoveUp: _,
      onMoveRight: _,
      onMoveDown: _,
      onMoveLeft: _,
      navEntryPreferPosition: _,
      scrollIntoViewWhenChildFocused: _,
      fnScrollIntoViewHandler: _,
      scrollIntoViewType: _,
      resetNavOnEntry: _,
      scrollRegionToStartOrEnd: _,
      excludeFromScrollRegionSearch: _,
      actionDescriptionMap: {
        ..._,
        ..._,
      },
    },
    gamepadEvents: _,
  };
}
function _(_) {
  return function (_) {
    let {
        focusClassName: _,
        focusWithinClassName: _,
        bFocusableByDefault: _,
        className: _,
        divRef: _,
        node: _,
        tabIndex: _,
        children: _,
        ..._
      } = _,
      _ = _(),
      _ = _(_.SubscribableHasFocus) && _,
      _ = _(_.SubscribableFocusWithin) && _,
      {
        bActiveTree: _,
        bActiveTreeWithinWindow: _,
        bDisableFocusClasses: _,
        bIsMounted: _,
      } = _(),
      _ = _ && !_,
      _ = _ && !_ && (_ !== void 0 || _);
    return _.createElement(
      _,
      {
        ..._,
        className: (0, _.default)(_, _ && _ && _, _ && _ && _),
        tabIndex: _ ? -1 : _,
        ref: _,
      },
      _,
    );
  };
}
var _ = _(`div`);
function _(_) {
  return (
    _.PlayNavSound(_.DefaultOk),
    _(_.currentTarget) && _.currentTarget.click(),
    !0
  );
}
var _ = _.createContext(void 0);
_.Provider;
function _(_, _, _, _, _) {
  let {
      elemProps: { focusClassName: _, children: _, "flow-children": _, ..._ },
      navOptions: _,
      gamepadEvents: _,
    } = _(_),
    {
      bFocusableByDefault: _ = !0,
      bActivateByDefault: _ = !1,
      bDOMElementFocusByDefault: _ = _,
    } = _ || {};
  _.focusable === void 0 && !_.disabled && _ && (_.focusable = !0);
  let { ref: _, node: _ } = _({
    layout: _(_),
    ..._,
  });
  (_.onOKButton ||
    (((`onClick` in _ && _.onClick) || (_ && (_ === !0 || _(_)))) &&
      (_.onOKButton = _)),
    _.focusable && !_
      ? (_.tabIndex = _.tabIndex || 0)
      : !_.focusable && _ && (_.tabIndex = _.tabIndex ?? -1),
    _(_, _));
  let _ = _(_, _, _(_)),
    _ = (0, _.useContext)(_)?.Component,
    _ = {
      ..._,
    };
  return (
    `onClick` in _ && (_.role ??= `button`),
    _
      ? ((_ = {
          ..._,
          divRef: _,
          node: _,
          focusClassName: (0, _.default)(_, `gpfocus`),
          focusWithinClassName: `gpfocuswithin`,
          bFocusableByDefault: _,
          className: (0, _.default)(_.className, `Focusable`),
        }),
        (0, _.jsx)(_.Provider, {
          value: _,
          children: _
            ? _.createElement(
                _,
                {
                  ..._,
                  Component: _,
                },
                _,
              )
            : _.createElement(_, _, _),
        }))
      : _.createElement(
          _,
          {
            ..._,
            ref: _,
            className: (0, _.default)(_.className, `Focusable`),
          },
          _,
        )
  );
}
function _(_, _) {
  let _ = _(_);
  return _.forwardRef(function (_, _) {
    return _(_, _, _, _, _);
  });
}
function _(_) {
  let _ = _(_);
  return _.forwardRef(function (_, _) {
    let {
        virtualKeyboardProps: _,
        props: { refKeyboardHandle: _, ..._ },
      } = _(_),
      _ = _(_, _(_, _));
    return _(_, _, _, _);
  });
}
function _() {
  return _.createRef();
}
(_(`div`, {
  bDOMElementFocusByDefault: !1,
}),
  _(`button`, {
    bActivateByDefault: (_) => _.type === `submit`,
  }));
var _ = _(`a`, {
    bActivateByDefault: !0,
    bDOMElementFocusByDefault: !1,
  }),
  _ = _.forwardRef(function (_, _) {
    let { href: _ = `#`, ..._ } = _;
    return (0, _.jsx)(_, {
      ref: _,
      href: _,
      ..._,
    });
  });
(_(`input`),
  _(`textarea`),
  _(`img`, {
    bDOMElementFocusByDefault: !1,
  }),
  _(`label`, {
    bActivateByDefault: !0,
    bDOMElementFocusByDefault: !1,
  }),
  _(`section`, {
    bFocusableByDefault: !1,
  }),
  _(`form`, {
    bFocusableByDefault: !1,
  }),
  _(`summary`, {
    bActivateByDefault: !0,
  }),
  _(`details`, {
    bFocusableByDefault: !1,
  }));
var _ = _.createContext({
  Component: _,
});
function _(_) {
  let {
      "flow-children": _,
      onActivate: _,
      onCancel: _,
      focusClassName: _,
      focusWithinClassName: _,
      ..._
    } = _,
    { elemProps: _, navOptions: _, gamepadEvents: _ } = _(_),
    _ = {},
    _ = _(_);
  (_ != _.NONE && (_.layout = _),
    _ && ((_.onClick = _.onClick || _), (_.onOKButton = _.onOKButton || _)),
    _.onOKButton &&
      _.focusable === void 0 &&
      _.focusableIfEmpty === void 0 &&
      (_.focusable = !0),
    _ && (_.onCancelButton = _.onCancelButton || _));
  let { ref: _, node: _ } = _({
      ..._,
      ..._,
    }),
    _ = _();
  ((_.className = (0, _.default)(_.className, `Panel`, _ && `Focusable`)),
    _(_, _));
  let _ = _(_),
    _ = _(_, _.ref, _);
  ((!_.focusable && !_.focusableIfEmpty) ||
    (_ && _.Tree.BUseVirtualFocus()) ||
    (_.tabIndex = _.tabIndex || 0),
    _.focusable && (_ || _.onOKButton) && (_.role ??= `button`));
  let _ = (0, _.useContext)(_).Component;
  return (0, _.jsx)(_.Provider, {
    value: _,
    children: _
      ? (0, _.jsx)(_, {
          ..._,
          divRef: _,
          node: _,
          focusClassName: (0, _.default)(_, `gpfocus`),
          focusWithinClassName: (0, _.default)(_, `gpfocuswithin`),
        })
      : (0, _.jsx)(`div`, {
          ..._,
          ref: _,
        }),
  });
}
var _ = Object.seal({
  onMoveUp: _,
  onMoveDown: _,
});
Object.seal({
  onMoveRight: _,
  onMoveLeft: _,
});
function _(_, _) {
  if (_.is_repeat) return !1;
  let _ = _.GetRelativeDirection(_.button);
  return _ == _.FORWARD
    ? _.BFocusFirstChild(_.GAMEPAD)
    : _ == _.BACKWARD && _.BFocusLastChild(_.GAMEPAD);
}
var _ = _({
    Arrow: () => _,
    ContextMenuHRSeparator: () => _,
    ContextMenuMouseOverlay: () => _,
    ContextMenuPopup: () => _,
    ContextMenuPosition: () => _,
    ContextMenuSeparator: () => _,
    ForceDesktop: () => _,
    IconContainer: () => _,
    Label: () => _,
    MenuSectionHeader: () => _,
    NoSeparation: () => _,
    PopoutSubMenu: () => _,
    PopoutSubMenuItems: () => _,
    SubMenu: () => _,
    UpperCase: () => _,
    active: () => _,
    contextMenu: () => _,
    contextMenuContents: () => _,
    contextMenuItem: () => _,
    default: () => _,
    "duration-app-launch": () => _,
  }),
  _ = `800ms`,
  _ = `Xf-QoOsf32Q-`,
  _ = `vBujnFG7jC4-`,
  _ = `JFSzUCtMXFw-`,
  _ = `_75X6HzwBhoc-`,
  _ = `n2n5yuvfD-s-`,
  _ = `_76JQCA2LSJ0-`,
  _ = `_1Zkw8Hwe0PE-`,
  _ = `pju3qtKRy-U-`,
  _ = `_1PjdoSdI-Ds-`,
  _ = `_0xElNZgUUhM-`,
  _ = `AsZnstpsNY8-`,
  _ = `_14S4-KzfcFY-`,
  _ = `zYoYvSs-1ps-`,
  _ = `NAZVjigYLJU-`,
  _ = `SCDLP7pPJQ0-`,
  _ = `TeCmREWVgIQ-`,
  _ = `avkhmtPZHyI-`,
  _ = `T4z8CIJ1QME-`,
  _ = `zBdMjSvgJP0-`,
  _ = {
    "duration-app-launch": `800ms`,
    ContextMenuMouseOverlay: _,
    ContextMenuPosition: _,
    contextMenu: _,
    ContextMenuPopup: _,
    contextMenuContents: _,
    contextMenuItem: _,
    active: _,
    MenuSectionHeader: _,
    ContextMenuSeparator: _,
    NoSeparation: _,
    UpperCase: _,
    SubMenu: _,
    Label: _,
    Arrow: _,
    IconContainer: _,
    ContextMenuHRSeparator: _,
    ForceDesktop: _,
    PopoutSubMenu: _,
    PopoutSubMenuItems: _,
  },
  _ = _.forwardRef((_, _) => {
    let { className: _, contextMenuStyles: _, disabled: _, ..._ } = _;
    return (0, _.jsx)(`div`, {
      ..._,
      ref: _,
      className: _(
        _,
        (_ || _).contextMenuItem,
        `contextMenuItem`,
        _ && `disabled`,
      ),
    });
  });
_.displayName = `MenuItem`;
function _(_) {
  return (0, _.jsx)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    className: `SVGIcon_Button SVGIcon_DownArrowContextMenu`,
    "data-name": `Layer 1`,
    viewBox: `0 0 128 128`,
    _: `0px`,
    _: `0px`,
    ..._,
    children: (0, _.jsx)(`polygon`, {
      points: `50 59.49 13.21 22.89 4.74 31.39 50 76.41 95.26 31.39 86.79 22.89 50 59.49`,
    }),
  });
}
function _(_) {
  let { color: _ = `#FFFFFF`, ..._ } = _;
  return (0, _.jsxs)(`svg`, {
    version: `1.1`,
    _: `Layer_2`,
    xmlns: `http://www.w3.org/2000/svg`,
    className: _(`SVGIcon_Button`, `SVGIcon_X_Line`, _.className),
    _: `0px`,
    _: `0px`,
    width: `256px`,
    height: `256px`,
    viewBox: `0 0 256 256`,
    ..._,
    children: [
      (0, _.jsx)(`line`, {
        fill: `none`,
        stroke: _,
        strokeWidth: `45`,
        strokeMiterlimit: `10`,
        _: `212`,
        _: `212`,
        _: `44`,
        _: `44`,
      }),
      (0, _.jsx)(`line`, {
        fill: `none`,
        stroke: _,
        strokeWidth: `45`,
        strokeMiterlimit: `10`,
        _: `44`,
        _: `212`,
        _: `212`,
        _: `44`,
      }),
    ],
  });
}
function _() {
  return (0, _.jsxs)(`svg`, {
    version: `1.1`,
    _: `base`,
    xmlns: `http://www.w3.org/2000/svg`,
    className: `SVGIcon_Button SVGIcon_Maximize`,
    _: `0px`,
    _: `0px`,
    width: `256px`,
    height: `256px`,
    viewBox: `0 0 256 256`,
    children: [
      (0, _.jsx)(`rect`, {
        _: `24`,
        _: `42.167`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `18`,
        strokeMiterlimit: `10`,
        width: `208`,
        height: `171.667`,
      }),
      (0, _.jsx)(`line`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `42`,
        strokeMiterlimit: `10`,
        _: `24`,
        _: `54.01`,
        _: `232`,
        _: `54.01`,
      }),
    ],
  });
}
function _() {
  return (0, _.jsx)(`svg`, {
    version: `1.1`,
    _: `base`,
    xmlns: `http://www.w3.org/2000/svg`,
    className: `SVGIcon_Button SVGIcon_Minimize`,
    _: `0px`,
    _: `0px`,
    width: `256px`,
    height: `256px`,
    viewBox: `0 0 256 256`,
    children: (0, _.jsx)(`line`, {
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `18`,
      strokeMiterlimit: `10`,
      _: `24`,
      _: `209.01`,
      _: `232`,
      _: `209.01`,
    }),
  });
}
function _() {
  return (0, _.jsxs)(`svg`, {
    version: `1.1`,
    _: `Layer_2`,
    xmlns: `http://www.w3.org/2000/svg`,
    className: `SVGIcon_Button SVGIcon_Restore`,
    _: `0px`,
    _: `0px`,
    width: `256px`,
    height: `256px`,
    viewBox: `0 0 256 256`,
    children: [
      (0, _.jsx)(`polyline`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `12`,
        strokeMiterlimit: `10`,
        points: `83,90.861 83,42.167 232,42.167 232,165.14 173,165.14 `,
      }),
      (0, _.jsx)(`rect`, {
        _: `24`,
        _: `90.861`,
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
function _(_, _, _, _ = ``, _) {
  let _ = _.map(
      (_) => `<path ${_.evenOdd ? `fill-rule="evenodd" ` : ``}d="${_._}"/>`,
    ).join(``),
    _ = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${_} ${_}">${_}<g fill="white"${_ ? ` mask="url(#${_})"` : ``}>${_}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(_)}")`;
}
_(
  [
    {
      _: `M25.4278 43.2456V44.1845H4.21729V43.2456H25.4278ZM23.8378 40.4288H5.8073V42.3066H23.8378V40.4288ZM17.4343 38.3771H20.7699L24.612 29.7202H21.3489L17.4343 31.9455L17.4363 38.377L17.4343 38.3771Z`,
      evenOdd: !0,
    },
    {
      _: `M12.2118 38.3771H8.87618L5.03307 29.7202H9.07046L12.2118 31.9455V38.3771Z`,
    },
    {
      _: `M19.0231 4.20573H25.1627V10.3453L29.3684 14.6842L25.1627 19.0231V25.1627H19.0231L14.6842 29.3684L10.3453 25.1627H4.20573V19.0231L0 14.6842L4.20573 10.3453V4.20573H10.3453L14.6842 0L19.0231 4.20573ZM17.0933 8.87034C15.9436 8.39411 14.6777 8.26919 13.4571 8.51184C12.2363 8.75467 11.1148 9.35458 10.2347 10.2347C9.35458 11.1148 8.75467 12.2363 8.51184 13.4571C8.26919 14.6777 8.39411 15.9436 8.87034 17.0933C9.34661 18.2427 10.1529 19.225 11.1873 19.9163C12.2222 20.6078 13.4395 20.9774 14.6842 20.9774C15.5112 20.9793 16.331 20.8178 17.0954 20.5022C17.8595 20.1866 18.5532 19.7224 19.1378 19.1378C19.7224 18.5532 20.1866 17.8595 20.5022 17.0954C20.8178 16.331 20.9793 15.5112 20.9774 14.6842C20.9774 13.4395 20.6078 12.2222 19.9163 11.1873C19.225 10.1529 18.2427 9.34661 17.0933 8.87034Z`,
      evenOdd: !0,
    },
  ],
  30,
  45,
);
function _(_, _ = !0) {
  return function (_, _, _) {
    let _ = _.value;
    _.value = function (..._) {
      let _ = this[_ + `_DebounceProperties`];
      (_ === void 0 &&
        (_ = this[_ + `_DebounceProperties`] =
          {
            hTimer: void 0,
            nPending: 0,
          }),
        _.hTimer === void 0
          ? (_ ? _.apply(this, _) : (_.nPending += 1),
            (_.hTimer = window.setInterval(() => {
              _.nPending > 0
                ? (_.apply(this, _), (_.nPending = 0))
                : (window.clearInterval(_.hTimer), (_.hTimer = void 0));
            }, _)))
          : (_.nPending += 1));
    };
  };
}
function _(_, _, _) {
  return _.createPortal(
    _.createElement(
      _.Suspense,
      {
        fallback: null,
      },
      _,
    ),
    _,
    _,
  );
}
var _ = _.createContext(null),
  _ = class extends _.Component {
    static contextType = _;
    m_navRef = _();
    get instance() {
      return this.context.instance;
    }
    componentDidMount() {
      (this.instance.SetLabel(this.props.label),
        this.m_navRef.current?.TakeFocus(),
        _(this.props.refInstance, this.instance));
    }
    componentDidUpdate(_) {
      _.label !== this.props.label &&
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
          children: _,
          className: _,
          label: _,
          onCancel: _,
          cancelText: _,
          refInstance: _,
          bForceDesktopPresentation: _,
          footer: _,
          role: _ = `menu`,
          labelId: _,
          style: _ = {},
          refScrollable: _,
          ..._
        } = this.props,
        _ = this.context.styles ?? _,
        _ = _ ?? _(`#Button_Cancel`);
      if (this.context.presentation == 1 && !_) {
        let _ = () => {
          (_ && _(), this.instance.Hide());
        };
        return (
          (_.overflowY = this.instance.BIsSubMenuVisible() ? `hidden` : void 0),
          (0, _.jsxs)(_, {
            ..._,
            className: _(
              _.contextMenuContents,
              {
                [_.hasSubMenu]: this.instance.BIsSubMenuVisible(),
              },
              _,
            ),
            "flow-children": `column`,
            onMoveLeft: this.HideIfSubmenu,
            onCancel: this.instance.BIsSubMenu() ? this.HideMenu : _,
            style: _,
            navEntryPreferPosition: _.PREFERRED_CHILD,
            navRef: this.m_navRef,
            ref: _,
            role: _,
            "aria-labelledby": _ ? _ : void 0,
            ..._,
            children: [
              _,
              _ &&
                (0, _.jsx)(`div`, {
                  _: _,
                  style: {
                    display: `none`,
                  },
                  children: _,
                }),
              !this.instance.BIsSubMenu() &&
                (0, _.jsxs)(_.Fragment, {
                  children: [
                    (0, _.jsx)(_, {}),
                    (0, _.jsx)(_, {
                      className: _.Cancel,
                      onSelected: _,
                      children: _,
                    }),
                    _,
                  ],
                }),
              this.instance.BIsSubMenuVisible() &&
                (0, _.jsx)(`div`, {
                  className: _.contextMenuFade,
                  onClick: () => this.instance.HideSubMenu(),
                }),
            ],
          })
        );
      }
      return (0, _.jsx)(`div`, {
        ref: _,
        style: _,
        ..._,
        className: _(
          {
            [_.contextMenuContents]: !0,
            [_.hasSubMenu]: this.instance.BIsSubMenuVisible(),
            [_.ForceDesktop]: _,
          },
          _,
        ),
        children: _,
      });
    }
  };
(_([_], _.prototype, `HideIfSubmenu`, null),
  _([_], _.prototype, `HideMenu`, null),
  (_ = _([_], _)));
function _(_) {
  let _ = _.useId();
  return (0, _.jsx)(_, {
    labelId: _,
    ..._,
  });
}
var _ = class extends _.PureComponent {
  static contextType = _;
  m_ref = _.createRef();
  m_refDiv = _.createRef();
  get element() {
    return this.m_refDiv.current;
  }
  get instance() {
    return this.context.instance;
  }
  OnClick(_) {
    this.props.disabled
      ? this.context.callbacks?.onDisabledItemSelected &&
        this.context.callbacks.onDisabledItemSelected()
      : (this.props.onClick && this.props.onClick(_),
        !this.props.bInteractableItem &&
          (this.props.onSelected && this.props.onSelected(_),
          this.context && this.instance.ForceHide()));
  }
  OnOKButton(_) {
    this.m_refDiv.current?.click();
  }
  OnMouseEnter(_) {
    this.context.presentation == 0 && this.instance.HideSubMenu();
  }
  Focus() {
    this.m_ref.current
      ? this.m_ref.current.TakeFocus()
      : this.m_refDiv.current && this.m_refDiv.current.focus();
  }
  render() {
    let {
        onSelected: _,
        bInteractableItem: _,
        onMoveRight: _,
        ..._
      } = this.props,
      _ = this.context?.styles ?? _;
    return this.context.presentation == 1
      ? (0, _.jsx)(_, {
          noFocusRing: !0,
          preferredFocus: this.props.selected,
          ref: this.m_refDiv,
          navRef: this.m_ref,
          onMouseEnter: this.OnMouseEnter,
          ..._,
          className: _(
            this.props.className,
            _.contextMenuItem,
            `contextMenuItem`,
            this.props.disabled && `disabled`,
            this.props.selected && _.Selected,
            this.props.tone == `positive` && _.Positive,
            this.props.tone == `emphasis` && _.Emphasis,
            this.props.tone == `destructive` && _.Destructive,
          ),
          focusClassName: _.Focused,
          onClick: this.props.disabled ? void 0 : this.OnClick,
          focusable: !this.props.disabled,
          onOKButton: this.OnOKButton,
          onMoveRight: _,
          unselectable: this.props.unselectable,
          role: _.role ?? `menuitem`,
          "aria-selected": this.props.selected,
          children: this.props.children,
        })
      : (0, _.jsx)(_, {
          ref: this.m_refDiv,
          onMouseEnter: this.OnMouseEnter,
          ..._,
          onClick: this.OnClick,
          unselectable: this.props.unselectable,
          className: this.props.className,
          role: _.role ?? `menuitem`,
          "aria-selected": this.props.selected,
          children: this.props.children,
        });
  }
};
(_([_], _.prototype, `OnClick`, null),
  _([_], _.prototype, `OnOKButton`, null),
  _([_], _.prototype, `OnMouseEnter`, null),
  _([_], _.prototype, `Focus`, null),
  _.PureComponent,
  _.PureComponent);
function _(_) {
  let _ = _.useContext(_).styles ?? _;
  return (0, _.jsx)(`div`, {
    className: _.ContextMenuSeparator,
    role: `separator`,
  });
}
var _ = class extends _.PureComponent {
  static contextType = _;
  m_refItem = _.createRef();
  constructor(_) {
    (super(_),
      (this.state = {
        bActive: !1,
      }));
  }
  get instance() {
    return this.context.instance;
  }
  OnSubMenuMouseEnter() {
    this.instance.CancelHideSubMenuTimer();
  }
  OnSubMenuHidden() {
    (this.setState({
      bActive: !1,
    }),
      this.props.bInGamepadUI &&
        this.context.presentation == 1 &&
        this.m_refItem.current &&
        this.m_refItem.current.Focus());
  }
  ShowSubMenu(_) {
    let _ = _ || this.m_refItem.current.element,
      _ = this.instance.ShowSubMenu(_, this.RenderSubMenu);
    return _
      ? (this.setState({
          bActive: !0,
        }),
        _.SetOnHideCallback(this.OnSubMenuHidden),
        !0)
      : !1;
  }
  RenderSubMenu() {
    return (0, _.jsx)(_, {
      onMouseEnter: this.OnSubMenuMouseEnter,
      label: this.props.label,
      children: this.props.children,
    });
  }
  OnMouseEnter(_) {
    this.context.presentation == 0 && this.ShowSubMenu(_.currentTarget);
  }
  OnClick(_) {
    (this.OnMouseEnter(_),
      this.props.onClick && this.props.onClick(_),
      this.props.bInGamepadUI &&
        this.context.presentation == 1 &&
        this.ShowSubMenu(_.currentTarget));
  }
  render() {
    let {
        label: _,
        selectedWithin: _,
        children: _,
        className: _,
        bInGamepadUI: _,
        ..._
      } = this.props,
      _ = this.context.styles ?? _;
    return (0, _.jsxs)(_, {
      ..._,
      ref: this.m_refItem,
      onClick: this.OnClick,
      selected: _ && !this.state.bActive,
      className: _(_, _.SubMenu, this.state.bActive && _.active),
      onMouseEnter: this.OnMouseEnter,
      bInteractableItem: !0,
      onMoveRight: () => this.ShowSubMenu(),
      children: [
        (0, _.jsx)(`div`, {
          className: _.Label,
          children: _,
        }),
        (0, _.jsx)(`div`, {
          className: _.Arrow,
          children: (0, _.jsx)(_, {}),
        }),
      ],
    });
  }
};
(_([_], _.prototype, `OnSubMenuMouseEnter`, null),
  _([_], _.prototype, `OnSubMenuHidden`, null),
  _([_], _.prototype, `ShowSubMenu`, null),
  _([_], _.prototype, `RenderSubMenu`, null),
  _([_], _.prototype, `OnMouseEnter`, null),
  _([_], _.prototype, `OnClick`, null));
var _ = class extends _.Component {
  m_elMenu = void 0;
  m_cReenteranceGuard = 1;
  m_mutationObserver;
  constructor(_) {
    (super(_),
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
  BindMenuElement(_) {
    (this.props.instance.SetElement(_),
      this.m_elMenu &&
        (this.m_mutationObserver.disconnect(),
        (!this.props.popup || this.props.options.bScreenCoordinates) &&
          this.m_elMenu.ownerDocument.defaultView?.removeEventListener(
            `resize`,
            this.OnWindowResize,
          )),
      _ &&
        (this.m_mutationObserver.observe(_, {
          childList: !0,
          subtree: !0,
        }),
        (!this.props.popup || this.props.options.bScreenCoordinates) &&
          _.ownerDocument.defaultView?.addEventListener(
            `resize`,
            this.OnWindowResize,
          )),
      (this.m_elMenu = _ || void 0),
      _.IN_CLIENT && this.props.popup && this.m_elMenu
        ? this.m_elMenu.ownerDocument.fonts.ready.then(() => {
            this.PositionMenu();
          })
        : this.PositionMenu(),
      this.state.ready ||
        (this.props.instance.SetTakeFocus(this.TakeFocus.bind(this)),
        this.setState(
          {
            ready: !0,
          },
          () => {
            this.props.options?.bSkipFocusWhenReady || this.TakeFocus();
          },
        )));
  }
  OnMenuMutation(_, _) {
    this.PositionMenu();
  }
  OnWindowResize() {
    this.PositionMenu();
  }
  OnBlur(_) {
    if (
      !(_.relatedTarget && _(_.currentTarget, _.relatedTarget)) &&
      !(
        _.relatedTarget &&
        this.props.instance.BIsElementInMenuHierarchy(_.relatedTarget)
      ) &&
      !this.props.instance.BIsSubMenuVisible() &&
      this.state.ready &&
      this.props.instance.visible
    ) {
      let _ = _() ? 150 : 0;
      this.props.instance.OnCancel(_);
    }
  }
  OnKeyDown(_) {
    _.keyCode == 27 &&
      this.state.ready &&
      (this.props.instance.Hide(), _.preventDefault(), _.stopPropagation());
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
        !_(this.m_elMenu, this.m_elMenu.ownerDocument.activeElement))
    ) {
      let _ = this.m_elMenu.querySelector(`.ContextMenuAutoFocus`);
      _ && _.focus ? _.focus() : this.m_elMenu.focus();
    }
  }
  PositionMenu(_ = !1) {
    let _ = this.props.options,
      _ = this.m_elMenu,
      _ = this.props.element;
    if (!_) return;
    let _ = this.props.popup != null,
      _ = this.parentWin;
    if (!_ || (_ && _.getComputedStyle(_).display === `none`)) return;
    let _ = this.props.clientX,
      _ = this.props.clientY,
      _ = 0,
      _ = 0,
      _ = _.innerWidth,
      _ = _.innerHeight,
      _ = _?.getBoundingClientRect();
    if (_) {
      if (
        (!_.bScreenCoordinates &&
          _ !== void 0 &&
          _ !== void 0 &&
          ((_ += _.screenLeft), (_ += _.screenTop)),
        (_ &&= _(_, _)),
        _.targetMonitor)
      )
        ((_ = _.targetMonitor.nScreenLeft),
          (_ = _.targetMonitor.nScreenTop),
          (_ = _.targetMonitor.nScreenWidth),
          (_ = _.targetMonitor.nScreenHeight));
      else {
        let _ = _.screen,
          _ = 0,
          _ = 0;
        (_.availLeft && (_ = _.availLeft),
          _.availTop && (_ = _.availTop),
          (_ = _),
          (_ = _),
          (_ = _.availWidth),
          (_ = _.availHeight));
      }
    }
    (_.bOverlapHorizontal || _.bOverlapVertical) && (_ = _ = void 0);
    let _ = _.getBoundingClientRect(),
      _ = {
        menuLeft: void 0,
        menuRight: void 0,
        menuTop: void 0,
        menuBottom: void 0,
        menuWidth: void 0,
        menuHeight: void 0,
        menuMinWidth: void 0,
      },
      _ = _ ?? _.left,
      _ = _ ?? _.right,
      _ = _.width;
    (_.bMatchWidth && ((_ = _ - _), (_.menuWidth = _)),
      _.bGrowToElementWidth && (_.menuMinWidth = Math.max(_, _ - _)));
    let _ = (_.bOverlapHorizontal ? _ : _) - _ - _,
      _ = _ > 0,
      _ = _ + _ - (_.bOverlapHorizontal ? _ : _) - _,
      _ = _ > 0,
      _ = _.bPreferPopLeft;
    _?.matches(`:dir(rtl)`) && (_ = !_);
    let _ = (_ || !_) && _;
    (!_ &&
      !_ &&
      ((_ = _ > _),
      _.bFitToWindow && ((_ += (_ ? _ : _) - 8), (_.menuWidth = _))),
      _
        ? (_.menuRight = _ - (_.bOverlapHorizontal ? _ : _))
        : (_.menuLeft = _.bOverlapHorizontal ? _ : _));
    let _ = _ ?? _.top,
      _ = _ ?? _.bottom,
      _ = _.scrollHeight;
    _.bMatchHeight && ((_ = _ - _), (_.menuHeight = _));
    let _ = (_.bOverlapVertical ? _ : _) - _ - _,
      _ = _ > 0,
      _ = _ + _ - (_.bOverlapVertical ? _ : _) - _,
      _ = _ > 0,
      _ = (_.bPreferPopTop || !_) && _ && !_.bDisablePopTop;
    if (!_ && !_) {
      let _ =
        _.bShiftToFitWindow === void 0
          ? !!_.bFitToWindow && !_.bOverlapHorizontal
          : _.bShiftToFitWindow;
      ((_ = _ > _ && !_.bDisablePopTop),
        _ && (_ ? (_.menuTop = 4) : (_.menuBottom = 4)),
        _.bFitToWindow &&
          (_ ? (_ = Math.min(_, _ - 8)) : (_ += _ ? _ : _),
          (_.menuHeight = _ - 8)));
    }
    (_.menuBottom === void 0 &&
      _.menuTop === void 0 &&
      (_
        ? (_.menuBottom = _ - (_.bOverlapVertical ? _ : _))
        : (_.menuTop = _.bOverlapVertical ? _ : _)),
      _
        ? ((_.menuHeight ||= _.height),
          (_.menuWidth ||= _.width),
          _.menuBottom &&
            !_.menuTop &&
            ((_.menuTop = _ - _.menuBottom - _.menuHeight),
            (_.menuBottom = void 0)),
          _.menuRight &&
            !_.menuLeft &&
            ((_.menuLeft = _ - _.menuRight - _.menuWidth),
            (_.menuRight = void 0)))
        : _.getComputedStyle(_).position != `fixed` &&
          (_.menuLeft && (_.menuLeft += _.scrollX),
          _.menuTop && (_.menuTop += _.scrollY),
          _.menuBottom &&
            (_.menuBottom +=
              _.document.body.clientHeight - _.scrollY - _.innerHeight),
          _.menuRight &&
            (_.menuRight +=
              _.document.body.clientWidth - _.scrollX - _.innerWidth)),
      (_ ||
        _.menuLeft !== this.state.menuLeft ||
        _.menuRight !== this.state.menuRight ||
        _.menuTop !== this.state.menuTop ||
        _.menuBottom !== this.state.menuBottom ||
        _.menuWidth !== this.state.menuWidth ||
        _.menuHeight !== this.state.menuHeight) &&
        this.setState(_));
  }
  PositionPopupWindow() {
    if (
      this.state.menuLeft === void 0 ||
      this.state.menuTop === void 0 ||
      this.state.menuWidth === void 0 ||
      this.state.menuHeight === void 0
    )
      return;
    let _ = this.props.popup?.window,
      _ = this.props.options;
    if (_.bScreenCoordinates) {
      let _ =
        _.targetMonitor?.flScaleToTargetMonitor ??
        this.parentWin?.devicePixelRatio;
      (_?.SteamClient.Window.MoveTo(
        this.state.menuLeft,
        this.state.menuTop,
        _ ?? !0,
      ),
        _?.SteamClient.Window.ResizeTo(
          this.state.menuWidth,
          this.state.menuHeight,
          _ ?? !0,
        ));
    } else
      this.parentWin?.SteamClient.Window.GetWindowRestoreDetails().then((_) => {
        let _ = this.state.menuLeft - this.parentWin.screenX,
          _ = this.state.menuTop - this.parentWin.screenY;
        try {
          _?.SteamClient.Window.PositionWindowRelative(
            _,
            _,
            _,
            this.state.menuWidth,
            this.state.menuHeight,
          );
        } catch (_) {
          console.error(_);
        }
      });
  }
  render() {
    let _ = {
      visibility: this.state.ready ? `visible` : `hidden`,
    };
    (this.props.options.flElementZoom &&
      this.props.options.flElementZoom > 0 &&
      (_.zoom = this.props.options.flElementZoom),
      this.props.popup
        ? (this.PositionPopupWindow(),
          this.state.menuMinWidth !== void 0 &&
            (_.minWidth = Math.floor(this.state.menuMinWidth)))
        : (this.state.menuTop === void 0
            ? this.state.menuBottom !== void 0 &&
              (_.bottom = this.state.menuBottom)
            : (_.top = this.state.menuTop),
          this.state.menuLeft === void 0
            ? this.state.menuRight !== void 0 &&
              (_.right = this.state.menuRight)
            : (_.left = this.state.menuLeft),
          this.state.menuHeight !== void 0 &&
            (_.height = this.state.menuHeight),
          this.state.menuWidth !== void 0 && (_.width = this.state.menuWidth),
          this.state.menuMinWidth !== void 0 &&
            (_.minWidth = this.state.menuMinWidth)));
    let _ = this.props.options.strClassName || `JFSzUCtMXFw-`;
    return (
      (this.props.options.bCreateHidden ||
        (this.props.instance.visible && this.state.ready)) &&
        (_ += ` visible`),
      this.props.instance.visible && this.state.ready && (_ += ` ready`),
      (_ += ` ` + _),
      this.props.options.bStandalone && (_ += ` undefined`),
      (0, _.jsx)(`div`, {
        className: _,
        ref: this.BindMenuElement,
        style: _,
        onBlur: this.OnBlur,
        onKeyDown: this.OnKeyDown,
        tabIndex: 0,
        children: this.props.children,
      })
    );
  }
};
(_([_], _.prototype, `BindMenuElement`, null),
  _([_, _(100)], _.prototype, `OnMenuMutation`, null),
  _([_], _.prototype, `OnWindowResize`, null),
  _([_], _.prototype, `OnBlur`, null),
  _([_], _.prototype, `OnKeyDown`, null),
  (_ = _([_], _)));
function _(_) {
  return (0, _.jsx)(`div`, {
    className: _,
  });
}
function _(_, _) {
  let _ = _.createEvent(`HTMLEvents`);
  (_.initEvent(`change`, !0, !1), _.dispatchEvent(_));
}
function _(_) {
  let _ = [],
    _ = _(_),
    _ = _.getSelection(),
    _ = _ && _.rangeCount > 0 && _.toString().length > 0,
    _ = _.target,
    _ = !1,
    _ = _.clientX,
    _ = _.clientY;
  if (
    (_ &&
      `tagName` in _ &&
      (_.tagName == `INPUT` || _.tagName == `TEXTAREA`) &&
      (_ = !0),
    _.IN_CLIENT && _ && _(_, `Browser.GetSpellingSuggestions`))
  ) {
    let [_, ..._] = _.SteamClient.Browser.GetSpellingSuggestions(),
      _ = _;
    (_ &&
      _.forEach((_, _) => {
        _.push(
          (0, _.jsx)(
            _,
            {
              onSelected: () => {
                (_.setRangeText(_),
                  _(_, _.document),
                  _.setSelectionRange(_.selectionEnd, _.selectionEnd),
                  _.focus());
              },
              className: _,
              children: _,
            },
            `spelling_${_}_${_}`,
          ),
        );
      }),
      _ &&
        _(_, `Browser.AddWordToDictionary`) &&
        ((_ = _.trim()),
        _.push(
          (0, _.jsx)(
            _,
            {
              onSelected: () => _.SteamClient.Browser.AddWordToDictionary(_),
              children: _(
                `#ContextMenu_AddToDictionary`,
                _.length < 30 ? _ : _.substring(0, 30) + `...`,
              ),
            },
            `addtodictionary_${_}`,
          ),
        )));
  }
  if (
    ((_.document.queryCommandEnabled(`cut`) || (_ && _)) &&
      _.push(
        (0, _.jsx)(
          _,
          {
            onSelected: () => {
              _.document.execCommand(`cut`);
            },
            children: _(`#ContextMenu_Cut`),
          },
          `cut`,
        ),
      ),
    (_.document.queryCommandEnabled(`copy`) || _) &&
      _.push(
        (0, _.jsx)(
          _,
          {
            onSelected: () => {
              _.document.execCommand(`copy`);
            },
            className: _,
            children: _(`#ContextMenu_Copy`),
          },
          `copy`,
        ),
      ),
    _.IN_CLIENT &&
      _ &&
      _(_, `Browser.Paste`) &&
      _.push(
        (0, _.jsx)(
          _,
          {
            onSelected: () => {
              (_.focus(), _.SteamClient.Browser.Paste());
            },
            className: _,
            children: _(`#ContextMenu_Paste`),
          },
          `paste`,
        ),
      ),
    _.IN_CLIENT && _()?.DEV_MODE)
  ) {
    let _ = [];
    (_(_, `Browser.OpenDevTools`) &&
      _.push(
        (0, _.jsx)(
          _,
          {
            onSelected: () => {
              (_.focus(), _.SteamClient.Browser.OpenDevTools());
            },
            children: `Open Dev Tools`,
          },
          `opendevtools`,
        ),
      ),
      _(_, `Browser.InspectElement`) &&
        _.push(
          (0, _.jsx)(
            _,
            {
              onSelected: () => {
                (_.focus(), _.SteamClient.Browser.InspectElement(_, _));
              },
              className: _,
              children: `Inspect Element`,
            },
            `inspectelement`,
          ),
        ),
      _.length > 0 &&
        (_.push((0, _.jsx)(_, {}, `devtools-separator`)), _.push(..._)));
  }
  if (_.length)
    _(
      (0, _.jsx)(_, {
        children: _,
      }),
      _,
      {
        bRootContextMenu: !0,
      },
    );
  else {
    if (_.shiftKey) return;
    (_.preventDefault(), _.stopPropagation());
  }
}
var _ = `EnableContextMenuBlurDelay3`;
function _() {
  return (window.localStorage && window.localStorage.getItem(_)) === `true`;
}
var _ = class _ {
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
  constructor(_, _) {
    (_(this), (this.m_ContextMenuManager = _), (this.m_rctElement = _));
  }
  get Manager() {
    return this.m_ContextMenuManager;
  }
  get key() {
    return (
      this.m_nKey ?? ((this.m_nKey = _.s_nNextKeyValue), _.s_nNextKeyValue++),
      this.m_nKey
    );
  }
  SetElement(_) {
    this.m_element = _;
  }
  SetPopup(_) {
    this.m_popupContextMenu = _;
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
  SetOnHideCallback(_) {
    this.m_fnOnHideCallback = _;
  }
  Show() {
    (this.CancelHideMenuTimer(),
      (this.m_bVisible = !0),
      this.m_ContextMenuManager.ShowMenu(this));
  }
  OnCancel(_ = 0) {
    (this.options?.onCancel && this.options.onCancel(), this.Hide(_));
  }
  Hide(_ = 0) {
    _ > 0
      ? (this.m_timerHideMenu = window.setTimeout(() => {
          ((this.m_timerHideMenu = 0), this.InternalHide());
        }, _))
      : this.InternalHide();
  }
  CancelHideMenuTimer() {
    this.m_timerHideMenu > 0 &&
      (clearTimeout(this.m_timerHideMenu), (this.m_timerHideMenu = 0));
  }
  SetPosition(_, _, _) {
    ((this.m_options = {
      ...this.m_options,
      ..._,
    }),
      (this.m_position.clientX = _),
      (this.m_position.clientY = _),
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
  SetTakeFocus(_) {
    this.m_fnTakeFocus = _;
  }
  ShowSubMenu(_, _) {
    return this.m_elSubmenuItem == _
      ? (this.CancelHideSubMenuTimer(), this.m_submenu?.TakeFocus(), null)
      : (this.InternalHideSubMenu(),
        (this.m_elSubmenuItem = _),
        (this.m_submenu = new _(this, _(), _, this.m_options.bForcePopup)),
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
  OnSubMenuDismissed(_) {
    this.m_submenu == _ && this.InternalHideSubMenu();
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
          this.TakeFocus(_.k_EWindowBringToFrontAndForceOS),
        (this.m_elSubmenuItem = null),
        this.m_submenu.InternalHide(),
        void 0)));
  }
  TakeFocus(_ = _.k_EWindowBringToFrontAndForceOS) {
    (this.m_popupContextMenu && this.m_popupContextMenu.Focus(_),
      this.m_fnTakeFocus && this.m_fnTakeFocus());
  }
  BInternalElementInParentHierarchy(_) {
    return (
      this.m_parentInstance != null &&
      (this.m_parentInstance.BIsChildElement(_) ||
        this.m_parentInstance.BInternalElementInParentHierarchy(_))
    );
  }
  BInternalElementInChildHierarchy(_) {
    return (
      this.m_submenu != null &&
      (this.m_submenu.BIsChildElement(_) ||
        this.m_submenu.BInternalElementInChildHierarchy(_))
    );
  }
  BIsChildElement(_) {
    return this.m_element
      ? _(this.m_element, _)
      : _(this.m_popupContextMenu?.root_element, _);
  }
  BHasFocus() {
    return this.m_popupContextMenu
      ? this.m_popupContextMenu.focused
      : _(this.m_element, this.m_element?.ownerDocument.activeElement);
  }
  BIsFocusInChildHierarchy() {
    return (
      this.m_submenu != null &&
      (this.m_submenu.BHasFocus() || this.m_submenu.BIsFocusInChildHierarchy())
    );
  }
  BIsElementInMenuHierarchy(_) {
    return (
      this.BInternalElementInParentHierarchy(_) ||
      this.BInternalElementInChildHierarchy(_)
    );
  }
  BIsSubMenuVisible() {
    return !!this.m_submenu;
  }
  SetLabel(_) {
    this.m_rctLabel = _;
  }
};
(_([_], _.prototype, `m_bVisible`, void 0),
  _([_.ref], _.prototype, `m_rctLabel`, void 0));
var _ = class extends _ {
    constructor(_, _, _, _, _, _) {
      (super(_, _),
        (this.m_options = _ || {}),
        (this.m_position = {
          element: _,
          clientX: _,
          clientY: _,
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
    Hide(_ = 0) {
      super.Hide(_);
    }
    ForceHide() {
      super.ForceHide();
    }
    BIsSubMenu() {
      return !1;
    }
  },
  _ = class extends _ {
    constructor(_, _, _, _) {
      (super(_.Manager, _),
        (this.m_parentInstance = _),
        (this.m_options = {
          bOverlapVertical: !0,
          strClassName: _.options.strClassName,
          bFitToWindow: _.options.bFitToWindow,
          bShiftToFitWindow: _.options.bShiftToFitWindow,
          bForcePopup: _,
        }),
        (this.m_position = {
          element: _,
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
  _ = class {
    m_callbacksMenusChanged = new _();
    m_ActiveMenu;
    m_rgActiveSubmenus = [];
    m_setHiddenMenus = new Set();
    constructor() {}
    CreateContextMenuInstance(_, _, _, _, _) {
      let _ = new _(this, _, _, _, _, _);
      return (
        _?.bCreateHidden &&
          (this.m_setHiddenMenus.add(_),
          this.m_callbacksMenusChanged.Dispatch()),
        _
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
      let _;
      return (
        (_ = this.m_ActiveMenu
          ? [
              this.m_ActiveMenu,
              ...this.m_rgActiveSubmenus,
              ...Array.from(this.m_setHiddenMenus),
            ]
          : [...this.m_rgActiveSubmenus, ...Array.from(this.m_setHiddenMenus)]),
        _.sort((_, _) => _.key - _.key)
      );
    }
    BShouldRenderMouseOverlay() {
      return (
        this.m_ActiveMenu && !this.m_ActiveMenu.options.bDisableMouseOverlay
      );
    }
    ShowMenu(_) {
      if (_.BIsSubMenu()) this.m_rgActiveSubmenus.push(_);
      else {
        if (_ == this.m_ActiveMenu) return;
        (this.m_ActiveMenu &&
          (this.m_ActiveMenu.options.bRetainOnHide &&
            this.m_setHiddenMenus.add(this.m_ActiveMenu),
          this.m_ActiveMenu.Hide()),
          (this.m_ActiveMenu = _),
          this.m_setHiddenMenus.delete(_));
      }
      this.m_callbacksMenusChanged.Dispatch();
    }
    HideMenu(_) {
      _.BIsSubMenu()
        ? _(this.m_rgActiveSubmenus, _) &&
          this.m_callbacksMenusChanged.Dispatch()
        : (_(_ == this.m_ActiveMenu, `Call to hide inactive menu`),
          _ == this.m_ActiveMenu &&
            (this.HideActiveMenu(), this.m_callbacksMenusChanged.Dispatch()));
    }
    ReleaseHiddenMenu(_) {
      this.m_setHiddenMenus.delete(_);
    }
  },
  _ = new (class {
    m_mapManagers = new WeakMap();
    GetContextMenuManagerFromWindow(_) {
      let _ = _?.ownerDocument?.defaultView || window;
      return this.GetContextMenuManager(_);
    }
    GetContextMenuManager(_) {
      let _ = this.m_mapManagers.get(_);
      if (!_) {
        let _ = _;
        for (; !_ && _.opener;)
          ((_ = _.opener), (_ = this.m_mapManagers.get(_)));
      }
      return (_ || ((_ = new _()), this.m_mapManagers.set(_, _)), _);
    }
    SetMenuManager(_, _) {
      (_(
        this.m_mapManagers.get(_) === void 0 || !_ || _ == window,
        `Stomping CContextMenuManager for ${_.document.title}!`,
      ),
        this.m_mapManagers.set(_, _));
    }
    RegisterChildWindow(_, _) {
      return (
        this.m_mapManagers.set(_, this.GetContextMenuManager(_)),
        () => this.m_mapManagers.delete(_)
      );
    }
  })();
function _(_, _, _) {
  let _,
    _,
    _,
    _ = _;
  if (_?.preventDefault && _?.stopPropagation) {
    if (_.shiftKey || (_.altKey && !_?.bRootContextMenu)) return null;
    (_.preventDefault(),
      _.stopPropagation(),
      (_ = _.currentTarget),
      (_ = _.clientX),
      (_ = _.clientY));
  } else _ = _;
  let _ = _.GetContextMenuManagerFromWindow(_).CreateContextMenuInstance(
    _,
    _,
    _,
    _,
    _,
  );
  return (_.Show(), _?.bCreateHidden && _.Hide(), _);
}
var _ = (0, _.createContext)({
    ownerWindow: window,
  }),
  _ = () => (0, _.useContext)(_);
function _(_) {
  let { ownerWindow: _, children: _ } = _,
    _ = (0, _.useMemo)(
      () => ({
        ownerWindow: _,
      }),
      [_],
    );
  return (0, _.createElement)(
    _.Provider,
    {
      value: _,
    },
    _,
  );
}
var _ = {
    m_unPID: 0,
    m_nBrowserID: -1,
  },
  _ = [],
  _ = 1e3,
  _ = class {
    m_fnRender;
    m_rgLoadingLinks = [];
    m_doc;
    constructor(_, _, _) {
      if (((this.m_doc = _), (this.m_rgLoadingLinks = []), _))
        for (let _ = 0; _ < _.length; _++) this.AddLink(_[_], !0);
      else if (_) {
        let _ = _.getElementsByTagName(`link`);
        for (let _ = 0; _ < _.length; _++) {
          let _ = _[_];
          this.AddLink(_, !1);
        }
      }
    }
    AddLink(_, _) {
      if (_) {
        let _ = !1;
        try {
          (_.sheet && _.sheet.cssRules && _.sheet.cssRules.length != 0) ||
            (_ = !0);
        } catch {}
        _ &&
          (_.addEventListener(`load`, this.OnLinkLoad),
          this.m_rgLoadingLinks.push(_));
      } else
        (_.addEventListener(`load`, this.OnLinkLoad),
          this.m_rgLoadingLinks.push(_));
    }
    SetTarget(_) {
      ((this.m_fnRender = _),
        this.m_rgLoadingLinks.length == 0 && this.RenderWhenFontsReady());
    }
    RenderWhenFontsReady() {
      let _ = this.m_doc?.fonts,
        _ = _ ? _.filter((_) => !_.check(_)) : [];
      if (_.length == 0) {
        this.Render();
        return;
      }
      let _ = window.setTimeout(this.Render, _);
      Promise.all(_.map((_) => _.load(_)))
        .catch((_) =>
          console.warn(`CRenderWhenLinksReady: font load failed`, _),
        )
        .then(() => {
          (window.clearTimeout(_), this.Render());
        });
    }
    Render() {
      (this.m_fnRender?.(), (this.m_fnRender = void 0));
    }
    OnLinkLoad(_) {
      (_.currentTarget.removeEventListener(`load`, this.OnLinkLoad),
        _(this.m_rgLoadingLinks, _.currentTarget),
        this.m_rgLoadingLinks.length == 0 && this.RenderWhenFontsReady());
    }
  };
(_([_], _.prototype, `Render`, null), _([_], _.prototype, `OnLinkLoad`, null));
var _ = (function (_) {
    return (
      (_[(_.None = 0)] = `None`),
      (_[(_.Minimized = 1)] = `Minimized`),
      (_[(_.Hidden = 2)] = `Hidden`),
      (_[(_.TooltipHint = 4)] = `TooltipHint`),
      (_[(_.NoTaskbarIcon = 8)] = `NoTaskbarIcon`),
      (_[(_.Resizable = 16)] = `Resizable`),
      (_[(_.NoScalePosition = 32)] = `NoScalePosition`),
      (_[(_.NoScaleSize = 64)] = `NoScaleSize`),
      (_[(_.Maximized = 128)] = `Maximized`),
      (_[(_.Composited = 256)] = `Composited`),
      (_[(_.NotFocusable = 512)] = `NotFocusable`),
      (_[(_.FullScreen = 1024)] = `FullScreen`),
      (_[(_.Fullscreen_Exclusive = 2048)] = `Fullscreen_Exclusive`),
      (_[(_.ApplyBrowserScaleToDimensions = 4096)] =
        `ApplyBrowserScaleToDimensions`),
      (_[(_.AlwaysOnTop = 8192)] = `AlwaysOnTop`),
      (_[(_.NoWindowShadow = 16384)] = `NoWindowShadow`),
      (_[(_.NoMinimize = 32768)] = `NoMinimize`),
      (_[(_.PopUpMenuHint = 65536)] = `PopUpMenuHint`),
      (_[(_.IgnoreSavedSize = 131072)] = `IgnoreSavedSize`),
      (_[(_.NoRoundedCorners = 262144)] = `NoRoundedCorners`),
      (_[(_.ForceRoundedCorners = 524288)] = `ForceRoundedCorners`),
      (_[(_.OverrideRedirect = 1048576)] = `OverrideRedirect`),
      (_[(_.IgnoreSteamDisplayScale = 2097152)] = `IgnoreSteamDisplayScale`),
      (_[(_.TransparentParentWindow = 4194304)] = `TransparentParentWindow`),
      (_[(_.DisableDPIScale = 8388608)] = `DisableDPIScale`),
      (_[(_.ForceBrowserVisible = 16777216)] = `ForceBrowserVisible`),
      (_[(_.NoWindowTransitions = 33554432)] = `NoWindowTransitions`),
      (_[(_.StartBelowSplash = 67108864)] = `StartBelowSplash`),
      (_[(_.SharedTexture = 134217728)] = `SharedTexture`),
      _
    );
  })({}),
  _ = (function (_) {
    return (
      (_[(_.Overlay = 0)] = `Overlay`),
      (_[(_.Notification = 1)] = `Notification`),
      (_[(_.Tooltip = 2)] = `Tooltip`),
      (_[(_.PopupContextMenu = 3)] = `PopupContextMenu`),
      (_[(_.StandaloneContextMenu = 4)] = `StandaloneContextMenu`),
      _
    );
  })({});
function _() {
  return _() ? 256 : 0;
}
function _(_) {
  let _ = 0;
  switch (_) {
    case 0:
      return ((_ |= 8192), (_ |= 8), (_ |= 512), (_ |= 4194304), _);
    case 1:
      return (
        (_ |= _(0)),
        (_ |= 16384),
        (_ |= 262144),
        (_ |= 1048576),
        (_ |= 16777216),
        _
      );
    case 2:
      return (
        (_ |= _(0)), (_ |= 262144), (_ |= 16384), (_ |= 4), (_ |= _()), _
      );
    case 3:
      return (
        (_ |= 8),
        (_ |= 262144),
        (_ |= 16384),
        (_ |= 65536),
        (_ |= 4194304),
        (_ |= _()),
        _
      );
    case 4:
      return (
        (_ = 8),
        (_ |= 262144),
        (_ |= 16384),
        (_ |= 1048576),
        (_ |= 4194304),
        (_ |= _()),
        _
      );
  }
}
function _() {
  let { ownerWindow: _ } = _();
  return _.GetPopupForWindow(_)?.browser_info || _;
}
var _ = class {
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
  constructor(_, _) {
    (_(this),
      _(
        _,
        `Name is required.  This is an internal name, different from title.`,
      ),
      (this.m_strName = _));
    let { title: _, eCreationFlags: _, ..._ } = _;
    ((this.m_rgParams = {
      ..._,
      eCreationFlags: _ ?? 0,
    }),
      this.m_rgParams.target_browser &&
        (this.m_strName += `_uid` + this.m_rgParams.target_browser.m_unPID),
      (this.m_bCreateHidden = !!(this.m_rgParams.eCreationFlags & 2)),
      (this.m_strTitle = _));
  }
  UpdateParamsBeforeShow(_) {
    return _;
  }
  OnDrop(_) {
    (console.log(`Ignoring drop onto toplevel window`, _),
      _.preventDefault(),
      _.stopPropagation());
  }
  OnDragOver(_) {
    (_.preventDefault(),
      (_.dataTransfer.dropEffect = `none`),
      _.stopPropagation());
  }
  OnMessage(_) {
    (_.data === `window_moved` && this.OnMove(),
      _.data === `window_resized` && this.OnResize(),
      _.data === `popup-created` && this.OnCreateInternal());
  }
  Show(_ = _.k_EWindowBringToFrontAndForceOS) {
    let _;
    ((_ =
      typeof _ == `boolean`
        ? _
          ? _.k_EWindowBringToFrontAndForceOS
          : _.k_EWindowBringToFrontInvalid
        : _),
      window.SteamClient && (this.m_rgParams.eCreationFlags |= 2),
      this.m_rgParams.eCreationFlags & 512 &&
        (_ = _.k_EWindowBringToFrontInvalid),
      this.BIsValid() &&
        (this.BIsClosed()
          ? ((this.m_popup = void 0), (this.m_element = void 0))
          : _ != _.k_EWindowBringToFrontInvalid && this.Focus(_)));
    let _ = _.GetExistingPopup(this.m_strName);
    if (_ && !this.m_rgParams.replace_existing_popup) return;
    this.m_rgParams = this.UpdateParamsBeforeShow(this.m_rgParams);
    let _, _, _;
    (_
      ? ((_ = _.m_element),
        (_ = _.m_popup),
        (_ = _.m_renderWhenReady),
        _.RemoveTrackedPopup(_),
        _.ReleasePopup(),
        _?.removeEventListener(`beforeunload`, _.OnBeforeUnloadEvent),
        _?.removeEventListener(`unload`, _.OnUnload),
        _?.removeEventListener(`resize`, _.OnResizeEvent),
        _?.removeEventListener(`focus`, this.OnFocusInternal),
        _?.removeEventListener(`blur`, this.OnBlurInternal),
        _?.removeEventListener(`drop`, _.OnDrop),
        _?.removeEventListener(`dragover`, _.OnDragOver),
        _?.removeEventListener(`message`, this.OnMessage))
      : (({ popup: _, element: _ } = _.CreatePopup(this.m_strName, {
          ...this.m_rgParams,
          title: this.m_strTitle,
        })),
        (_ = new _(_?.document, _))),
      _ &&
        _ &&
        ((_.document.title = this.m_strTitle),
        _.addEventListener(`beforeunload`, this.OnBeforeUnloadEvent),
        _.addEventListener(`unload`, this.OnUnload),
        _.addEventListener(`resize`, this.OnResizeEvent),
        _.addEventListener(`focus`, this.OnFocusInternal),
        _.addEventListener(`blur`, this.OnBlurInternal),
        _.addEventListener(`drop`, this.OnDrop),
        _.addEventListener(`dragover`, this.OnDragOver),
        _.addEventListener(`message`, this.OnMessage),
        _.LANGUAGE &&
          (_.document.documentElement.setAttribute(`lang`, _() ?? ``),
          _(_.LANGUAGE) &&
            _.document.documentElement.setAttribute(`dir`, `rtl`)),
        (this.m_popup = _),
        (this.m_element = _),
        (this.m_renderWhenReady = _),
        this.m_renderWhenReady?.SetTarget(() => {
          this.m_popup &&
            this.m_element &&
            this.RenderInternal(this.m_popup, this.m_element, _);
        })),
      _.AddTrackedPopup(this),
      _ &&
        (this.OnCreateInternal(),
        _ != _.k_EWindowBringToFrontInvalid && this.Focus(_)));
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
  RenderInternal(_, _, _) {
    this.m_bCreated
      ? (this.browser_info &&
          _(this.browser_info.m_eBrowserType) &&
          (_.ownerDocument.body.className += ` VR`),
        this.Render(_, _),
        this.OnLoad(),
        _?.SteamClient &&
          !this.m_bCreateHidden &&
          (_ == _.k_EWindowBringToFrontInvalid
            ? _.SteamClient.Window.ShowWindow()
            : _.SteamClient.Window.BringToFront(_)))
      : (this.m_onCreateRender = () => this.RenderInternal(_, _, _));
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
  OnUnload(_) {
    (this.RemoveEventListeners(),
      _.RemoveTrackedPopup(this),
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
  set title(_) {
    ((this.m_strTitle = _),
      this.m_popup && (this.m_popup.document.title = this.m_strTitle));
  }
  get params() {
    return this.m_rgParams;
  }
  Focus(_ = _.k_EWindowBringToFrontAndForceOS) {
    this.m_popup &&
      _ != _.k_EWindowBringToFrontInvalid &&
      (_(this.m_popup, `Window.BringToFront`)
        ? this.m_popup.SteamClient.Window.BringToFront(_)
        : this.m_popup.focus());
  }
  Close() {
    this.m_popup &&
      (_(this.m_popup, `Window.Close`)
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
    return _(this.m_popup, `Window.GetWindowRestoreDetails`) &&
      !this.m_popup.closed
      ? this.m_popup.SteamClient.Window.GetWindowRestoreDetails()
      : Promise.resolve(``);
  }
  IsMinimized() {
    return _(this.m_popup, `Window.IsWindowMinimized`) && !this.m_popup.closed
      ? this.m_popup.SteamClient.Window.IsWindowMinimized()
      : Promise.resolve(!1);
  }
  IsMaximized() {
    return _(this.m_popup, `Window.IsWindowMaximized`) && !this.m_popup.closed
      ? this.m_popup.SteamClient.Window.IsWindowMaximized()
      : Promise.resolve(!1);
  }
  ReleasePopup() {
    (this.OnClose(), (this.m_popup = null));
  }
  OnMove() {}
  OnResize() {
    this.IsMaximized().then((_) => {
      _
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
  RegisterChildBrowserView(_) {
    return (
      this.m_rgChildBrowserViews.push(_),
      {
        Unregister: () =>
          (this.m_rgChildBrowserViews = this.m_rgChildBrowserViews.filter(
            (_) => _ != _,
          )),
      }
    );
  }
};
(_([_], _.prototype, `m_bFocused`, void 0),
  _([_], _.prototype, `OnMessage`, null),
  _([_], _.prototype, `RenderInternal`, null),
  _([_], _.prototype, `OnCreateInternal`, null),
  _([_], _.prototype, `OnResizeEvent`, null),
  _([_], _.prototype, `OnBeforeUnloadEvent`, null),
  _([_], _.prototype, `OnUnload`, null),
  _([_], _.prototype, `OnFocusInternal`, null),
  _([_], _.prototype, `OnBlurInternal`, null),
  _(
    [_],
    class extends _ {
      m_strSavedDimensionsKey;
      m_strInitialSavedDimensionsKey;
      m_strInitialRestoreDetails;
      m_bExpires;
      constructor(_, _, _, _) {
        (super(_, _), this.SetSavedDimensionsKey(_), (this.m_bExpires = _));
      }
      BIsInOverlay() {
        return (
          this.browser_info &&
          this.browser_info.m_unPID != 0 &&
          this.browser_info.m_nBrowserID != -1
        );
      }
      SetSavedDimensionsKey(_) {
        this.m_strSavedDimensionsKey = _;
      }
      UpdateParamsBeforeShow(_) {
        return (
          this.m_strSavedDimensionsKey &&
          !_.bIgnoreSavedDimensions &&
          !_.strRestoreDetails
            ? ((this.m_strInitialSavedDimensionsKey =
                this.GetSavedDimensionsKey()),
              (_.strRestoreDetails = _.GetRestoreDetails(
                this.m_strInitialSavedDimensionsKey,
              )))
            : _.strRestoreDetails &&
              ((this.m_strInitialSavedDimensionsKey =
                this.GetSavedDimensionsKey()),
              _.SetRestoreDetails(
                this.m_strInitialSavedDimensionsKey,
                _.strRestoreDetails,
                this.m_bExpires,
              )),
          _
        );
      }
      OnLoad() {
        this.GetWindowRestoreDetails().then((_) => {
          ((this.m_strInitialRestoreDetails = _), this.OnResizeComplete(_));
        });
      }
      OnMove() {
        (super.OnMove(), this.QueryAndStoreWindowPosition());
      }
      OnResize() {
        (super.OnResize(), this.QueryAndStoreWindowPosition());
      }
      OnResizeComplete(_) {}
      QueryAndStoreWindowPosition() {
        if (this.m_strInitialRestoreDetails) {
          let _ = this.GetSavedDimensionsKey();
          this.m_popup?.setTimeout(() => {
            this.GetWindowRestoreDetails().then((_) => {
              let _ =
                this.m_rgParams.strRestoreDetails == _ &&
                _ == this.m_strInitialSavedDimensionsKey;
              this.m_popup &&
                this.m_strSavedDimensionsKey &&
                _ &&
                !_ &&
                (_.SetRestoreDetails(_, _, this.m_bExpires),
                (this.m_rgParams.strRestoreDetails = _),
                (this.m_strInitialSavedDimensionsKey = _),
                this.OnResizeComplete(_));
            });
          }, 30);
        }
      }
      OnBeforeUnload() {
        (this.QueryAndStoreWindowPosition(), super.OnBeforeUnload());
      }
      OnClose() {}
      SaveWindowPosition(_) {
        (_.SetRestoreDetails(this.GetSavedDimensionsKey(), _, !1),
          (this.m_rgParams.strRestoreDetails = _));
      }
    }.prototype,
    `QueryAndStoreWindowPosition`,
    null,
  ));
var _ = class {
  m_bShuttingDown = !1;
  m_mapPopups = _.map([], {
    deep: !1,
  });
  m_rgShutdownCallbacks = [];
  m_rgPopupCreatedCallbacks = new _();
  m_rgPopupDestroyedCallbacks = new _();
  m_unCurrentAccountID = 0;
  m_mapRestoreDetails = new Map();
  m_bSaveRequired = !1;
  m_DynamicCSSObserver;
  constructor() {
    if (`addEventListener` in window) {
      window.addEventListener(`beforeunload`, (_) => {
        this.m_bShuttingDown = !0;
        for (let _ of this.m_rgShutdownCallbacks) _();
        let _ = [];
        this.m_mapPopups.forEach((_) => {
          _.BIsValid() && !_.BIsClosed() && _.push(_);
        });
        for (let _ of _)
          (_(_.window, `Browser.SetShouldExitSteamOnBrowserClosed`) &&
            _.window.SteamClient.Browser.SetShouldExitSteamOnBrowserClosed(!1),
            _(_.window, `Window.SetHideOnClose`) &&
              _.window.SteamClient.Window.SetHideOnClose(!1),
            _.Close());
        (this.m_bSaveRequired && this.SaveSavedDimensionStore(),
          this.m_mapPopups.clear());
      });
      let _ = document.querySelector(`head`);
      (_(_, `Couldn't find head element`),
        _ &&
          ((this.m_DynamicCSSObserver = new MutationObserver(() => {
            let _ = _();
            this.m_mapPopups.forEach((_) => {
              _(_.window.document, _, !1);
            });
          })),
          this.m_DynamicCSSObserver.observe(_, {
            childList: !0,
          })));
    }
  }
  BAnyPopupHasFocus() {
    for (let _ of this.m_mapPopups.values()) if (_.focused) return !0;
    return !1;
  }
  BAnyMenuHasFocus() {
    for (let _ of this.m_mapPopups.values())
      if (_.focused && (_.params.eCreationFlags ?? 0) & 8) return !0;
    return !1;
  }
  SetCurrentLoggedInAccountID(_) {
    this.m_unCurrentAccountID != _ &&
      ((this.m_unCurrentAccountID = _),
      _ ? this.LoadSavedDimensionStore() : this.ClearSavedDimensionStore());
  }
  AddShutdownCallback(_) {
    this.m_rgShutdownCallbacks.push(_);
  }
  AddPopupCreatedCallback(_) {
    return this.m_rgPopupCreatedCallbacks.Register(_);
  }
  AddPopupDestroyedCallback(_) {
    return this.m_rgPopupDestroyedCallbacks.Register(_);
  }
  AddTrackedPopup(_) {
    (this.m_mapPopups.set(_.GetName(), _),
      _.BIsValid() && this.m_rgPopupCreatedCallbacks.Dispatch(_));
  }
  RemoveTrackedPopup(_) {
    (this.m_rgPopupDestroyedCallbacks.Dispatch(_),
      this.m_mapPopups.delete(_.GetName()));
  }
  GetExistingPopup(_) {
    return this.m_mapPopups.get(_);
  }
  GetPopups() {
    return this.m_mapPopups.values();
  }
  GetPopupForWindow(_) {
    for (let _ of this.m_mapPopups.values()) if (_.window === _) return _;
  }
  GetPopupForVROverlayKey(_) {
    if (_)
      return Array.from(this.m_mapPopups.values()).find(
        (_) => _.params.strVROverlayKey == _,
      );
  }
  ClosePopupsOwnedByBrowser(_) {
    this.m_mapPopups.forEach((_) => {
      _.browser_info &&
        _.browser_info.m_nBrowserID == _.m_nBrowserID &&
        _.browser_info.m_unPID == _.m_unPID &&
        _.Close();
    });
  }
  static CreatePopup(_, _) {
    let _ = _.dimensions || {},
      _ = _.width || 300,
      _ = _.height || 300,
      _ = _.title,
      _ = `width=` + _ + `,height=` + _;
    (_.left !== void 0 && (_ += `,left=` + _.left),
      _.top !== void 0 && (_ += `,top=` + _.top),
      (_ += `,resizeable,status=0,toolbar=0,menubar=0,location=0`));
    let _ = `about:blank`,
      _ = [];
    (_.push(`createflags=` + _.eCreationFlags),
      _.minWidth && _.push(`minwidth=` + _.minWidth),
      _.minHeight && _.push(`minheight=` + _.minHeight),
      _.maxWidth && _.maxWidth != 1 / 0 && _.push(`maxwidth=` + _.maxWidth),
      _.maxHeight && _.maxHeight != 1 / 0 && _.push(`maxheight=` + _.maxHeight),
      _.target_browser
        ? (_.push(`pid=` + _.target_browser.m_unPID),
          _.push(`browser=` + _.target_browser.m_nBrowserID),
          _.target_browser.m_eBrowserType
            ? _.push(`browserType=` + _.target_browser.m_eBrowserType)
            : _.browserType && _.push(`browserType=` + _.browserType),
          _.availscreenwidth &&
            _.availscreenheight &&
            (_.push(`screenavailwidth=` + _.availscreenwidth),
            _.push(`screenavailheight=` + _.availscreenheight)))
        : _.browserType && _.push(`browserType=` + _.browserType),
      _.strVROverlayKey && _.push(`vrOverlayKey=` + _.strVROverlayKey),
      _.strRestoreDetails && _.push(`restoredetails=` + _.strRestoreDetails),
      _.window_opener_id && _.push(`openerid=` + _.window_opener_id),
      _.parent_container_popup_id &&
        _.push(`parentcontainerpopupid=` + _.parent_container_popup_id),
      _.center_on_window &&
        _.left === void 0 &&
        _.top === void 0 &&
        _.push(
          `centerOnBrowserID=` +
            _.center_on_window.SteamClient.Browser.GetBrowserID(),
        ),
      _.strUserAgent && _.push(`useragent=` + _.strUserAgent),
      _.hwndParent && _.push(`hwndParent=` + _.hwndParent),
      _.bPinned && _.push(`pinned=true`),
      _.bModal && _.push(`modal=true`),
      _ && (_ += `?` + _.join(`&`)));
    let _ = (_.owner_window || window).open(_, _, _);
    if (!_)
      return (
        console.error(
          `Failed to create popup, browser/CEF may be blocking popups for "${window.location.origin}"`,
        ),
        {}
      );
    let _ = ``;
    _.html_class && (_ = `class="${_.html_class}"`);
    let _ = ``;
    _.body_class && (_ = `class="${_.body_class}"`);
    let _ = ``;
    _.body_role && (_ = `role="${_.body_role}"`);
    let _ = ``;
    _.popup_class && (_ = `class="${_.popup_class}"`);
    let _ = `<!DOCTYPE html><html ${_}><head><title></title></head><body ${_} ${_}><div id="popup_target" ${_}></div></body></html>`;
    return (
      _.document.write(_),
      (_.document.title = _),
      _.document.close(),
      _(_, _()),
      {
        popup: _,
        element: _.document.getElementById(`popup_target`),
      }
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
    let _ = this.GetLocalStorageKey();
    this.m_mapRestoreDetails.clear();
    let _ = window.localStorage.getItem(_);
    if (_)
      try {
        let _ = JSON.parse(_);
        this.m_mapRestoreDetails = new Map(_);
      } catch {}
  }
  SaveSavedDimensionStore() {
    if (!this.m_unCurrentAccountID || !this.m_bSaveRequired) return;
    let _ = this.GetLocalStorageKey(),
      _ = JSON.stringify(Array.from(this.m_mapRestoreDetails));
    try {
      (window.localStorage.setItem(_, _), (this.m_bSaveRequired = !1));
    } catch (_) {
      if (`name` in _ && _.name == `QuotaExceededError`) {
        console.log(`Quota exceeded`);
        for (let _ of Object.keys(window.localStorage))
          _.startsWith(`PopupSavedDimensions_`) &&
            _ != _ &&
            window.localStorage.removeItem(_);
        (window.localStorage.setItem(_, _), (this.m_bSaveRequired = !1));
      }
    }
  }
  DebouncedSaveSavedDimensionStore() {
    this.SaveSavedDimensionStore();
  }
  ClearSavedDimensionStore() {
    (this.m_mapRestoreDetails?.clear(), (this.m_bSaveRequired = !1));
  }
  GetRestoreDetails(_) {
    if (!this.m_mapRestoreDetails?.has(_)) return ``;
    let _ = this.m_mapRestoreDetails.get(_);
    return (
      (_.last_used = Date.now()),
      (this.m_bSaveRequired = !0),
      _.strRestoreDetails
    );
  }
  SetRestoreDetails(_, _, _) {
    if (_) {
      if (_) {
        if (this.m_mapRestoreDetails.size > 50) {
          let _ = null,
            _ = Date.now();
          for (let _ of Array.from(this.m_mapRestoreDetails.keys())) {
            let _ = this.m_mapRestoreDetails.get(_);
            _.last_used < _ && _.bExpires && ((_ = _.last_used), (_ = _));
          }
          _ && this.m_mapRestoreDetails.delete(_);
        }
        let _ = {
          strRestoreDetails: _,
          last_used: Date.now(),
          bExpires: _,
        };
        this.m_mapRestoreDetails.set(_, _);
      } else this.m_mapRestoreDetails.delete(_);
      ((this.m_bSaveRequired = !0),
        this.m_bShuttingDown
          ? this.SaveSavedDimensionStore()
          : this.DebouncedSaveSavedDimensionStore());
    }
  }
};
_([_, _(100)], _.prototype, `DebouncedSaveSavedDimensionStore`, null);
var _ = new _();
window.g_PopupManager = _;
var _ = _.createContext(null);
function _(_) {
  let {
      refContextMenuManager: _,
      bRegisterMenuManager: _ = !0,
      children: _,
    } = _,
    _ = _()?.ownerWindow || window,
    _ = _.useRef(void 0);
  return (
    (_.current ||= new _()),
    _.useLayoutEffect(() => {
      if (_)
        return (
          _.SetMenuManager(_, _.current), () => _.SetMenuManager(_, void 0)
        );
    }, [_, _]),
    _.useLayoutEffect(() => (_(_, _.current), () => _(_, void 0)), [_]),
    (0, _.jsx)(_.Provider, {
      value: _.current,
      children: _,
    })
  );
}
function _() {
  return _.useContext(_);
}
var _ = null;
try {
  _ = new WebAssembly.Instance(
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
function _(_, _, _) {
  ((this.low = _ | 0), (this.high = _ | 0), (this.unsigned = !!_));
}
(_.prototype.__isLong__,
  Object.defineProperty(_.prototype, "__isLong__", {
    value: !0,
  }));
function _(_) {
  return (_ && _.__isLong__) === !0;
}
function _(_) {
  var _ = Math.clz32(_ & -_);
  return _ ? 31 - _ : _;
}
_.isLong = _;
var _ = {},
  _ = {};
function _(_, _) {
  var _, _, _;
  return _
    ? ((_ >>>= 0),
      (_ = 0 <= _ && _ < 256) && ((_ = _[_]), _)
        ? _
        : ((_ = _(_, 0, !0)), _ && (_[_] = _), _))
    : ((_ |= 0),
      (_ = -128 <= _ && _ < 128) && ((_ = _[_]), _)
        ? _
        : ((_ = _(_, _ < 0 ? -1 : 0, !1)), _ && (_[_] = _), _));
}
_.fromInt = _;
function _(_, _) {
  if (isNaN(_)) return _ ? _ : _;
  if (_) {
    if (_ < 0) return _;
    if (_ >= _) return _;
  } else {
    if (_ <= -_) return _;
    if (_ + 1 >= _) return _;
  }
  return _ < 0 ? _(-_, _).neg() : _((_ % _) | 0, (_ / _) | 0, _);
}
_.fromNumber = _;
function _(_, _, _) {
  return new _(_, _, _);
}
_.fromBits = _;
var _ = Math.pow;
function _(_, _, _) {
  if (_.length === 0) throw Error(`empty string`);
  if (
    (typeof _ == `number` ? ((_ = _), (_ = !1)) : (_ = !!_),
    _ === `NaN` || _ === `Infinity` || _ === `+Infinity` || _ === `-Infinity`)
  )
    return _ ? _ : _;
  if (((_ ||= 10), _ < 2 || 36 < _)) throw RangeError(`radix`);
  var _;
  if ((_ = _.indexOf(`-`)) > 0) throw Error(`interior hyphen`);
  if (_ === 0) return _(_.substring(1), _, _).neg();
  for (var _ = _(_(_, 8)), _ = _, _ = 0; _ < _.length; _ += 8) {
    var _ = Math.min(8, _.length - _),
      _ = parseInt(_.substring(_, _ + _), _);
    if (_ < 8) {
      var _ = _(_(_, _));
      _ = _.mul(_).add(_(_));
    } else ((_ = _.mul(_)), (_ = _.add(_(_))));
  }
  return ((_.unsigned = _), _);
}
_.fromString = _;
function _(_, _) {
  return typeof _ == `number`
    ? _(_, _)
    : typeof _ == `string`
      ? _(_, _)
      : _(_.low, _.high, typeof _ == `boolean` ? _ : _.unsigned);
}
_.fromValue = _;
var _ = 65536,
  _ = 1 << 24,
  _ = _ * _,
  _ = _ * _,
  _ = _ / 2,
  _ = _(_),
  _ = _(0);
_.ZERO = _;
var _ = _(0, !0);
_.UZERO = _;
var _ = _(1);
_.ONE = _;
var _ = _(1, !0);
_.UONE = _;
var _ = _(-1);
_.NEG_ONE = _;
var _ = _(-1, 2147483647, !1);
_.MAX_VALUE = _;
var _ = _(-1, -1, !0);
_.MAX_UNSIGNED_VALUE = _;
var _ = _(0, -2147483648, !1);
_.MIN_VALUE = _;
var _ = _.prototype;
((_.toInt = function () {
  return this.unsigned ? this.low >>> 0 : this.low;
}),
  (_.toNumber = function () {
    return this.unsigned
      ? (this.high >>> 0) * _ + (this.low >>> 0)
      : this.high * _ + (this.low >>> 0);
  }),
  (_.toString = function (_) {
    if (((_ ||= 10), _ < 2 || 36 < _)) throw RangeError(`radix`);
    if (this.isZero()) return `0`;
    if (this.isNegative()) {
      if (this._(_)) {
        var _ = _(_),
          _ = this.div(_),
          _ = _.mul(_).sub(this);
        return _.toString(_) + _.toInt().toString(_);
      }
      return `-` + this.neg().toString(_);
    }
    for (var _ = _(_(_, 6), this.unsigned), _ = this, _ = ``; ;) {
      var _ = _.div(_),
        _ = (_.sub(_.mul(_)).toInt() >>> 0).toString(_);
      if (((_ = _), _.isZero())) return _ + _;
      for (; _.length < 6;) _ = `0` + _;
      _ = `` + _ + _;
    }
  }),
  (_.getHighBits = function () {
    return this.high;
  }),
  (_.getHighBitsUnsigned = function () {
    return this.high >>> 0;
  }),
  (_.getLowBits = function () {
    return this.low;
  }),
  (_.getLowBitsUnsigned = function () {
    return this.low >>> 0;
  }),
  (_.getNumBitsAbs = function () {
    if (this.isNegative()) return this._(_) ? 64 : this.neg().getNumBitsAbs();
    for (
      var _ = this.high == 0 ? this.low : this.high, _ = 31;
      _ > 0 && !(_ & (1 << _));
      _--
    );
    return this.high == 0 ? _ + 1 : _ + 33;
  }),
  (_.isSafeInteger = function () {
    var _ = this.high >> 21;
    return (
      !_ ||
      (!this.unsigned && _ === -1 && (this.low !== 0 || this.high !== -2097152))
    );
  }),
  (_.isZero = function () {
    return this.high === 0 && this.low === 0;
  }),
  (_.eqz = _.isZero),
  (_.isNegative = function () {
    return !this.unsigned && this.high < 0;
  }),
  (_.isPositive = function () {
    return this.unsigned || this.high >= 0;
  }),
  (_.isOdd = function () {
    return (this.low & 1) == 1;
  }),
  (_.isEven = function () {
    return !(this.low & 1);
  }),
  (_.equals = function (_) {
    return (
      _(_) || (_ = _(_)),
      this.unsigned !== _.unsigned &&
      this.high >>> 31 == 1 &&
      _.high >>> 31 == 1
        ? !1
        : this.high === _.high && this.low === _.low
    );
  }),
  (_._ = _.equals),
  (_.notEquals = function (_) {
    return !this._(_);
  }),
  (_.neq = _.notEquals),
  (_._ = _.notEquals),
  (_.lessThan = function (_) {
    return this.comp(_) < 0;
  }),
  (_._ = _.lessThan),
  (_.lessThanOrEqual = function (_) {
    return this.comp(_) <= 0;
  }),
  (_.lte = _.lessThanOrEqual),
  (_._ = _.lessThanOrEqual),
  (_.greaterThan = function (_) {
    return this.comp(_) > 0;
  }),
  (_._ = _.greaterThan),
  (_.greaterThanOrEqual = function (_) {
    return this.comp(_) >= 0;
  }),
  (_.gte = _.greaterThanOrEqual),
  (_._ = _.greaterThanOrEqual),
  (_.compare = function (_) {
    if ((_(_) || (_ = _(_)), this._(_))) return 0;
    var _ = this.isNegative(),
      _ = _.isNegative();
    return _ && !_
      ? -1
      : !_ && _
        ? 1
        : this.unsigned
          ? _.high >>> 0 > this.high >>> 0 ||
            (_.high === this.high && _.low >>> 0 > this.low >>> 0)
            ? -1
            : 1
          : this.sub(_).isNegative()
            ? -1
            : 1;
  }),
  (_.comp = _.compare),
  (_.negate = function () {
    return !this.unsigned && this._(_) ? _ : this.not().add(_);
  }),
  (_.neg = _.negate),
  (_.add = function (_) {
    _(_) || (_ = _(_));
    var _ = this.high >>> 16,
      _ = this.high & 65535,
      _ = this.low >>> 16,
      _ = this.low & 65535,
      _ = _.high >>> 16,
      _ = _.high & 65535,
      _ = _.low >>> 16,
      _ = _.low & 65535,
      _ = 0,
      _ = 0,
      _ = 0,
      _ = 0;
    return (
      (_ += _ + _),
      (_ += _ >>> 16),
      (_ &= 65535),
      (_ += _ + _),
      (_ += _ >>> 16),
      (_ &= 65535),
      (_ += _ + _),
      (_ += _ >>> 16),
      (_ &= 65535),
      (_ += _ + _),
      (_ &= 65535),
      _((_ << 16) | _, (_ << 16) | _, this.unsigned)
    );
  }),
  (_.subtract = function (_) {
    return (_(_) || (_ = _(_)), this.add(_.neg()));
  }),
  (_.sub = _.subtract),
  (_.multiply = function (_) {
    if (this.isZero()) return this;
    if ((_(_) || (_ = _(_)), _))
      return _(
        _.mul(this.low, this.high, _.low, _.high),
        _.get_high(),
        this.unsigned,
      );
    if (_.isZero()) return this.unsigned ? _ : _;
    if (this._(_)) return _.isOdd() ? _ : _;
    if (_._(_)) return this.isOdd() ? _ : _;
    if (this.isNegative())
      return _.isNegative() ? this.neg().mul(_.neg()) : this.neg().mul(_).neg();
    if (_.isNegative()) return this.mul(_.neg()).neg();
    if (this._(_) && _._(_))
      return _(this.toNumber() * _.toNumber(), this.unsigned);
    var _ = this.high >>> 16,
      _ = this.high & 65535,
      _ = this.low >>> 16,
      _ = this.low & 65535,
      _ = _.high >>> 16,
      _ = _.high & 65535,
      _ = _.low >>> 16,
      _ = _.low & 65535,
      _ = 0,
      _ = 0,
      _ = 0,
      _ = 0;
    return (
      (_ += _ * _),
      (_ += _ >>> 16),
      (_ &= 65535),
      (_ += _ * _),
      (_ += _ >>> 16),
      (_ &= 65535),
      (_ += _ * _),
      (_ += _ >>> 16),
      (_ &= 65535),
      (_ += _ * _),
      (_ += _ >>> 16),
      (_ &= 65535),
      (_ += _ * _),
      (_ += _ >>> 16),
      (_ &= 65535),
      (_ += _ * _),
      (_ += _ >>> 16),
      (_ &= 65535),
      (_ += _ * _ + _ * _ + _ * _ + _ * _),
      (_ &= 65535),
      _((_ << 16) | _, (_ << 16) | _, this.unsigned)
    );
  }),
  (_.mul = _.multiply),
  (_.divide = function (_) {
    if ((_(_) || (_ = _(_)), _.isZero())) throw Error(`division by zero`);
    if (_)
      return !this.unsigned &&
        this.high === -2147483648 &&
        _.low === -1 &&
        _.high === -1
        ? this
        : _(
            (this.unsigned ? _.div_u : _.div_s)(
              this.low,
              this.high,
              _.low,
              _.high,
            ),
            _.get_high(),
            this.unsigned,
          );
    if (this.isZero()) return this.unsigned ? _ : _;
    var _, _, _;
    if (this.unsigned) {
      if ((_.unsigned || (_ = _.toUnsigned()), _._(this))) return _;
      if (_._(this.shru(1))) return _;
      _ = _;
    } else {
      if (this._(_))
        return _._(_) || _._(_)
          ? _
          : _._(_)
            ? _
            : ((_ = this.shr(1).div(_).shl(1)),
              _._(_)
                ? _.isNegative()
                  ? _
                  : _
                : ((_ = this.sub(_.mul(_))), (_ = _.add(_.div(_))), _));
      if (_._(_)) return this.unsigned ? _ : _;
      if (this.isNegative())
        return _.isNegative()
          ? this.neg().div(_.neg())
          : this.neg().div(_).neg();
      if (_.isNegative()) return this.div(_.neg()).neg();
      _ = _;
    }
    for (_ = this; _.gte(_);) {
      _ = Math.max(1, Math.floor(_.toNumber() / _.toNumber()));
      for (
        var _ = Math.ceil(Math.log(_) / Math.LN2),
          _ = _ <= 48 ? 1 : _(2, _ - 48),
          _ = _(_),
          _ = _.mul(_);
        _.isNegative() || _._(_);
      )
        ((_ -= _), (_ = _(_, this.unsigned)), (_ = _.mul(_)));
      (_.isZero() && (_ = _), (_ = _.add(_)), (_ = _.sub(_)));
    }
    return _;
  }),
  (_.div = _.divide),
  (_.modulo = function (_) {
    return (
      _(_) || (_ = _(_)),
      _
        ? _(
            (this.unsigned ? _.rem_u : _.rem_s)(
              this.low,
              this.high,
              _.low,
              _.high,
            ),
            _.get_high(),
            this.unsigned,
          )
        : this.sub(this.div(_).mul(_))
    );
  }),
  (_.mod = _.modulo),
  (_.rem = _.modulo),
  (_.not = function () {
    return _(~this.low, ~this.high, this.unsigned);
  }),
  (_.countLeadingZeros = function () {
    return this.high ? Math.clz32(this.high) : Math.clz32(this.low) + 32;
  }),
  (_.clz = _.countLeadingZeros),
  (_.countTrailingZeros = function () {
    return this.low ? _(this.low) : _(this.high) + 32;
  }),
  (_.ctz = _.countTrailingZeros),
  (_.and = function (_) {
    return (
      _(_) || (_ = _(_)), _(this.low & _.low, this.high & _.high, this.unsigned)
    );
  }),
  (_._ = function (_) {
    return (
      _(_) || (_ = _(_)), _(this.low | _.low, this.high | _.high, this.unsigned)
    );
  }),
  (_.xor = function (_) {
    return (
      _(_) || (_ = _(_)), _(this.low ^ _.low, this.high ^ _.high, this.unsigned)
    );
  }),
  (_.shiftLeft = function (_) {
    return (
      _(_) && (_ = _.toInt()),
      (_ &= 63) == 0
        ? this
        : _ < 32
          ? _(
              this.low << _,
              (this.high << _) | (this.low >>> (32 - _)),
              this.unsigned,
            )
          : _(0, this.low << (_ - 32), this.unsigned)
    );
  }),
  (_.shl = _.shiftLeft),
  (_.shiftRight = function (_) {
    return (
      _(_) && (_ = _.toInt()),
      (_ &= 63) == 0
        ? this
        : _ < 32
          ? _(
              (this.low >>> _) | (this.high << (32 - _)),
              this.high >> _,
              this.unsigned,
            )
          : _(this.high >> (_ - 32), this.high >= 0 ? 0 : -1, this.unsigned)
    );
  }),
  (_.shr = _.shiftRight),
  (_.shiftRightUnsigned = function (_) {
    return (
      _(_) && (_ = _.toInt()),
      (_ &= 63) == 0
        ? this
        : _ < 32
          ? _(
              (this.low >>> _) | (this.high << (32 - _)),
              this.high >>> _,
              this.unsigned,
            )
          : _(_ === 32 ? this.high : this.high >>> (_ - 32), 0, this.unsigned)
    );
  }),
  (_.shru = _.shiftRightUnsigned),
  (_.shr_u = _.shiftRightUnsigned),
  (_.rotateLeft = function (_) {
    var _;
    return (
      _(_) && (_ = _.toInt()),
      (_ &= 63) == 0
        ? this
        : _ === 32
          ? _(this.high, this.low, this.unsigned)
          : _ < 32
            ? ((_ = 32 - _),
              _(
                (this.low << _) | (this.high >>> _),
                (this.high << _) | (this.low >>> _),
                this.unsigned,
              ))
            : ((_ -= 32),
              (_ = 32 - _),
              _(
                (this.high << _) | (this.low >>> _),
                (this.low << _) | (this.high >>> _),
                this.unsigned,
              ))
    );
  }),
  (_.rotl = _.rotateLeft),
  (_.rotateRight = function (_) {
    var _;
    return (
      _(_) && (_ = _.toInt()),
      (_ &= 63) == 0
        ? this
        : _ === 32
          ? _(this.high, this.low, this.unsigned)
          : _ < 32
            ? ((_ = 32 - _),
              _(
                (this.high << _) | (this.low >>> _),
                (this.low << _) | (this.high >>> _),
                this.unsigned,
              ))
            : ((_ -= 32),
              (_ = 32 - _),
              _(
                (this.low << _) | (this.high >>> _),
                (this.high << _) | (this.low >>> _),
                this.unsigned,
              ))
    );
  }),
  (_.rotr = _.rotateRight),
  (_.toSigned = function () {
    return this.unsigned ? _(this.low, this.high, !1) : this;
  }),
  (_.toUnsigned = function () {
    return this.unsigned ? this : _(this.low, this.high, !0);
  }),
  (_.toBytes = function (_) {
    return _ ? this.toBytesLE() : this.toBytesBE();
  }),
  (_.toBytesLE = function () {
    var _ = this.high,
      _ = this.low;
    return [
      _ & 255,
      (_ >>> 8) & 255,
      (_ >>> 16) & 255,
      _ >>> 24,
      _ & 255,
      (_ >>> 8) & 255,
      (_ >>> 16) & 255,
      _ >>> 24,
    ];
  }),
  (_.toBytesBE = function () {
    var _ = this.high,
      _ = this.low;
    return [
      _ >>> 24,
      (_ >>> 16) & 255,
      (_ >>> 8) & 255,
      _ & 255,
      _ >>> 24,
      (_ >>> 16) & 255,
      (_ >>> 8) & 255,
      _ & 255,
    ];
  }),
  (_.fromBytes = function (_, _, _) {
    return _ ? _.fromBytesLE(_, _) : _.fromBytesBE(_, _);
  }),
  (_.fromBytesLE = function (_, _) {
    return new _(
      _[0] | (_[1] << 8) | (_[2] << 16) | (_[3] << 24),
      _[4] | (_[5] << 8) | (_[6] << 16) | (_[7] << 24),
      _,
    );
  }),
  (_.fromBytesBE = function (_, _) {
    return new _(
      (_[4] << 24) | (_[5] << 16) | (_[6] << 8) | _[7],
      (_[0] << 24) | (_[1] << 16) | (_[2] << 8) | _[3],
      _,
    );
  }),
  typeof BigInt == `function` &&
    ((_.fromBigInt = function (_, _) {
      return _(
        Number(BigInt.asIntN(32, _)),
        Number(BigInt.asIntN(32, _ >> BigInt(32))),
        _,
      );
    }),
    (_.fromValue = function (_, _) {
      return typeof _ == `bigint` ? _.fromBigInt(_, _) : _(_, _);
    }),
    (_.toBigInt = function () {
      var _ = BigInt(this.low >>> 0);
      return (
        (BigInt(this.unsigned ? this.high >>> 0 : this.high) << BigInt(32)) | _
      );
    })));
var _ = _.createContext({
  body_class: ``,
});
function _() {
  return _.useContext(_);
}
function _(_, _, _) {
  let _ = _.useRef(void 0),
    [_, _] = _.useState(void 0),
    _ = _();
  return (
    (_.current ||= new _(_, _(_, _), _)),
    (_.current.m_callbacks = _),
    _.useEffect(
      () => (
        _.current?.params.bNoInitialShow ||
          _.current?.Show(
            _.current?.params.eWindowBringToFront ??
              _.k_EWindowBringToFrontAndForceOS,
          ),
        () => {
          ((_.current.m_callbacks = void 0),
            _.current.window?.SteamClient.Window.SetHideOnClose &&
              _.current.window?.SteamClient.Window.SetHideOnClose(!1),
            _.current.Close());
        }
      ),
      [],
    ),
    _.useEffect(() => {
      _.current.window?.SteamClient.Window.SetHideOnClose &&
        _.current.window?.SteamClient.Window.SetHideOnClose(!!_.bHideOnClose);
    }, [_.bHideOnClose]),
    {
      popup: _.current.window,
      element: _,
      popupObj: _.current,
    }
  );
}
function _(_, _) {
  return {
    ..._,
    body_class: _(_.body_class, _.body_class),
  };
}
var _ = class extends _ {
    m_callbacks;
    m_fnReadyToRender;
    constructor(_, _, _) {
      (super(_, _), (this.m_fnReadyToRender = _));
    }
    DoCallback(_) {
      this.m_callbacks?.[_]?.(this.m_popup, this.m_element);
    }
    UpdateParamsBeforeShow(_) {
      return this.m_callbacks?.updateParamsBeforeShow
        ? this.m_callbacks.updateParamsBeforeShow(_)
        : _;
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
    Render(_, _) {
      this.m_fnReadyToRender(_);
    }
  },
  _ = class extends _.Component {
    state = {};
    constructor(_) {
      (super(_), (this.state.lastErrorKey = _.errorKey));
    }
    componentDidCatch(_, _) {
      (_()
        .ReportError(_, {
          strComponentStack: _.componentStack || void 0,
        })
        .then(
          (_) =>
            _ &&
            this.setState({
              identifierHash: _.identifierHash,
            }),
        ),
        this.setState({
          error: {
            error: _,
            info: _,
          },
          lastErrorKey: this.props.errorKey,
        }));
    }
    Reset() {
      this.setState({
        error: void 0,
      });
    }
    render() {
      let { children: _, fallback: _, errorKey: _ } = this.props,
        { error: _, identifierHash: _, lastErrorKey: _ } = this.state;
      return _ && _ == _
        ? _ === void 0
          ? _().reporting_enabled
            ? (0, _.jsx)(_, {
                error: _,
                identifierHash: _,
                store: _(),
                onRefresh: this.Reset,
              })
            : (0, _.jsx)(_, {
                error: _,
                onDismiss: this.Reset,
              })
          : typeof _ == `function`
            ? _(_.error)
            : _
        : _ || null;
    }
  };
_([_], _.prototype, `Reset`, null);
var _ = ({ error: _, onDismiss: _ }) => {
    let _ = _.error ? _.error.stack : `Stack missing`,
      _ = _.info ? _.info.componentStack : ``,
      _ = (_.error && _.error.message) || `unknown error`;
    return (0, _.jsxs)(_, {
      children: [
        (0, _.jsxs)(_, {
          children: [`Error: "`, _, `"`],
        }),
        `\xA0\xA0\xA0`,
        (0, _.jsx)(_, {
          onClick: _,
          children: `(x) Dismiss`,
        }),
        (0, _.jsx)(`br`, {}),
        (0, _.jsx)(_, {
          children: _,
        }),
        (0, _.jsxs)(_, {
          children: [`The error occurred while rendering:`, _],
        }),
      ],
    });
  },
  _ = (_) => {
    let { error: _, onRefresh: _, identifierHash: _, store: _ } = _,
      _ = (_.error && _.error.message) || `unknown error`,
      _ = `${_.product}_${_.version}_${_}`;
    return (0, _.jsxs)(_, {
      children: [
        (0, _.jsxs)(_, {
          children: [
            `Something went wrong while displaying this content. `,
            (0, _.jsx)(_, {
              onClick: _,
              children: `Refresh`,
            }),
          ],
        }),
        (0, _.jsxs)(_, {
          children: [`Error Reference: `, _],
        }),
        (0, _.jsx)(_, {
          children: _,
        }),
      ],
    });
  },
  _ = ({ onClick: _, children: _ }) => {
    let _ = _.useRef(null),
      _ = _();
    return (
      _.useEffect(() => {
        let _ = _.current;
        _ && _ && !_.NavTree().GetLastFocusedNode() && _.TakeFocus();
      }, [_]),
      (0, _.jsx)(_, {
        navRef: _,
        style: {
          color: `inherit`,
          textDecoration: `underline`,
          cursor: `pointer`,
        },
        onClick: (_) => {
          (_.preventDefault(), _());
        },
        children: _,
      })
    );
  },
  _ = ({ children: _ }) =>
    (0, _.jsx)(`div`, {
      style: {
        overflow: `auto`,
        marginLeft: `15px`,
        color: `white`,
        fontSize: `16px`,
        userSelect: `auto`,
        backgroundColor: `black`,
      },
      className: `ErrorBoundary`,
      children: _,
    }),
  _ = ({ children: _ }) =>
    (0, _.jsx)(`h1`, {
      style: {
        fontSize: `20px`,
        display: `inline-block`,
        marginTop: `15px`,
        userSelect: `auto`,
      },
      children: _,
    }),
  _ = ({ children: _ }) =>
    (0, _.jsx)(`pre`, {
      style: {
        marginTop: `15px`,
        opacity: 0.7,
        userSelect: `auto`,
      },
      children: _,
    });
function _(_) {
  let { managerOverride: _, bSuppressMouseOverlay: _ } = _,
    _ = _(),
    _ = _(),
    _ = _(),
    _ = _ ?? _;
  _(_.OnMenusChanged, _);
  let _ = !_ && _.BShouldRenderMouseOverlay(),
    _ = _.GetAllMenus();
  return (0, _.jsxs)(_.Fragment, {
    children: [
      _ && (0, _.jsx)(_, {}),
      _.map((_) =>
        (0, _.jsx)(
          _,
          {
            children: (0, _.jsx)(_, {
              instance: _,
              browserInfo: _,
            }),
          },
          _.key,
        ),
      ),
    ],
  });
}
function _(_) {
  let { instance: _, browserInfo: _, children: _ } = _,
    _ = _(),
    _ = _().ownerWindow,
    _ = _.useRef(void 0);
  _.current === void 0 &&
    (_.current =
      (_.options.bForcePopup || _.innerWidth < 400 || _?.BOnlyPopups()) &&
      !!_.SteamClient?.Window);
  let _ = _.useMemo(
      () => ({
        instance: _,
        styles: _,
        presentation: 0,
      }),
      [_],
    ),
    _ = _ || _.ReactElement;
  return (0, _.jsx)(_.Provider, {
    value: _,
    children: _.current
      ? (0, _.jsx)(_, {
          instance: _,
          browserInfo: _,
          children: _,
        })
      : (0, _.jsx)(_, {
          instance: _,
          children: _,
        }),
  });
}
function _(_) {
  let { instance: _, children: _ } = _;
  return (0, _.jsx)(_, {
    ..._.position,
    children: _,
  });
}
function _(_) {
  let { instance: _, browserInfo: _, children: _ } = _,
    [_, _] = _.useState(),
    _ = _().ownerWindow,
    _ = _.SteamClient.Browser.GetBrowserID(),
    _ = _.useCallback(
      (_) => {
        let { options: _, position: _ } = _,
          _ = _.element;
        if (_.bScreenCoordinates)
          _.dimensions = {
            left: _.clientX,
            top: _.clientY,
            width: 2,
            height: 1,
          };
        else {
          let _ = _(_, _.getBoundingClientRect());
          ((_.dimensions = {
            left: _.right,
            top: _.top,
            width: 2,
            height: 1,
          }),
            (_.availscreenwidth = _.screen.availWidth),
            (_.availscreenheight = _.screen.availHeight));
        }
        return _;
      },
      [_, _],
    ),
    _ = _.options.bStandalone
      ? _(_.StandaloneContextMenu)
      : _(_.PopupContextMenu);
  (_.options.bCreateHidden && (_ |= _.Hidden),
    _.options.bAlwaysOnTop && (_ |= _.AlwaysOnTop));
  let { popupObj: _, element: _ } = _(
    `contextmenu_` + _.key,
    {
      title: _.options.title || `Menu`,
      html_class: _(_, `client_chat_frame`, _.options.bStandalone && void 0),
      popup_class: void 0,
      body_class: _(void 0, `ContextMenuPopupBody`),
      replace_existing_popup: !1,
      target_browser: _,
      window_opener_id: _,
      bHideOnClose: !0,
      eCreationFlags: _,
    },
    {
      updateParamsBeforeShow: _,
    },
  );
  return (
    (0, _.useEffect)(() => {
      if (_) {
        if (_.visible) {
          if (_) {
            (_.PositionMenu(), _.PositionPopupWindow());
            let _ = _.options.bNoFocusWhenShown
              ? _.k_EWindowBringToFrontWithoutForcingOS
              : _.k_EWindowBringToFrontAndForceOS;
            _.TakeFocus(_);
          }
        } else
          _.options.bRetainOnHide &&
            window.setTimeout(() => {
              _.window?.SteamClient.Window.HideWindow();
            }, 30);
      }
    }, [_, _, _.visible, _]),
    _(_.window),
    _.useEffect(() => {
      _.SetPopup(_);
    }, [_, _]),
    _
      ? _(
          (0, _.jsx)(_, {
            ref: _,
            ..._.position,
            parentWin: _,
            popup: _,
            children: _,
          }),
          _,
        )
      : null
  );
}
function _(_) {
  let [_, _] = (0, _.useState)(!0);
  return (
    (0, _.useEffect)(() => {
      (0, _.startTransition)(() => {
        _(!0);
      });
    }, []),
    _ ? _.children : (_.fallback ?? null)
  );
}
function _(_) {
  let [_, _] = _.useState(!1),
    _ = _.useCallback(() => {
      _(_, `Window.IsWindowMaximized`)
        ? _.SteamClient.Window.IsWindowMaximized().then((_) => {
            _(_);
          })
        : _?.screen &&
          _(
            _.screen.availWidth == _.innerWidth &&
              _.screen.availHeight == _.innerHeight,
          );
    }, [_]);
  return (
    _.useEffect(_, [_, _]), _(_, `resize`, _), _(_, `window_resized`, _), _
  );
}
function _(_, _ = 100) {
  let [_, _] = _.useState(!1),
    _ = _.useCallback(() => _(!0), [_]),
    _ = _.useCallback(() => _(!1), [_]);
  return (
    _.useEffect(() => {
      if (_)
        return (
          _.addEventListener(`focus`, _),
          _.addEventListener(`blur`, _),
          () => {
            (_.removeEventListener(`focus`, _),
              _.removeEventListener(`blur`, _));
          }
        );
    }, [_, _, _]),
    _(_, _)
  );
}
function _(_) {
  let { popup: _, onMaximize: _, bOSX: _ } = _,
    _ = _(_),
    _ = _.useCallback(() => {
      _
        ? _()
        : _(_, `Window.ToggleMaximize`) &&
          _.SteamClient.Window.ToggleMaximize();
    }, [_, _]);
  return (0, _.jsx)(_, {
    className: _(_ ? `restoreButton` : `maximizeButton`, `windowControlButton`),
    onClick: _,
    children: !_ && (_ ? (0, _.jsx)(_, {}) : (0, _.jsx)(_, {})),
  });
}
function _(_) {
  let { popup: _, onMinimize: _, bOSX: _ } = _,
    _ = _.useCallback(() => {
      _.SteamClient.Window.Minimize();
    }, [_]);
  return (0, _.jsx)(_, {
    className: `minimizeButton windowControlButton`,
    onClick: _ ?? _,
    children: !_ && (0, _.jsx)(_, {}),
  });
}
function _(_) {
  let { popup: _, onClose: _, bOSX: _ } = _,
    _ = _.useCallback(() => {
      _ && (_(_, `Window.Close`) ? _.SteamClient.Window.Close() : _.close());
    }, [_]);
  return (0, _.jsx)(_, {
    className: `closeButton windowControlButton`,
    onClick: _ ?? _,
    children: !_ && (0, _.jsx)(_, {}),
  });
}
function _(_) {
  let { className: _, onClick: _, children: _ } = _,
    _ = _.useCallback(
      (_) => {
        _ && (_.stopPropagation(), _(_));
      },
      [_],
    );
  return (0, _.jsx)(`div`, {
    className: _(`title-area-icon`, _),
    onClick: _,
    children: (0, _.jsx)(`div`, {
      className: `title-area-icon-inner`,
      children: _,
    }),
  });
}
function _(_) {
  let {
      className: _,
      style: _,
      hideActions: _,
      hideClose: _,
      hideMin: _,
      hideMax: _,
      bOSX: _ = _(),
      bForceWindowFocused: _,
      onMinimize: _,
      onMaximize: _,
      onClose: _,
      extraActions: _,
      popup: _,
      children: _,
    } = _,
    _ = _(_);
  return (0, _.jsxs)(`div`, {
    className: _(
      `TitleBar`,
      `title-area`,
      _ && `OSX`,
      (_ || _) && `WindowFocus`,
      _,
    ),
    style: _,
    children: [
      (0, _.jsx)(`div`, {
        className: `title-area-highlight`,
      }),
      (0, _.jsx)(`div`, {
        className: `title-area-children`,
        children: _,
      }),
      !_ &&
        (0, _.jsxs)(_.Fragment, {
          children: [
            _ &&
              (0, _.jsx)(`div`, {
                className: `title-bar-actions extra-actions`,
                children: _,
              }),
            (0, _.jsxs)(`div`, {
              className: `title-bar-actions window-controls`,
              children: [
                !_ &&
                  (0, _.jsx)(_, {
                    popup: _,
                    onClose: _,
                    bOSX: _,
                  }),
                !_ &&
                  (0, _.jsx)(_, {
                    popup: _,
                    onMaximize: _,
                    bOSX: _,
                  }),
                !_ &&
                  (0, _.jsx)(_, {
                    popup: _,
                    onMinimize: _,
                    bOSX: _,
                  }),
              ],
            }),
          ],
        }),
    ],
  });
}
function _(_) {
  let { Modal: _ } = _,
    { name: _, modalProps: _, options: _ } = _,
    _ = _().ownerWindow,
    { popup: _, element: _ } = _(
      _,
      {
        title: _.strTitle,
        html_class:
          `client_chat_frame fullheight ModalDialogPopup LegacyPopup ` +
          (_.className || ``),
        body_class: `fullheight ModalDialogBody`,
        popup_class: `fullheight popup_chat_frame`,
        owner_window: void 0,
        replace_existing_popup: !0,
        target_browser: _.browserContext,
        availscreenwidth: _.screen.availWidth,
        availscreenheight: _.screen.availHeight,
        bModal: _.bHideMainWindowForPopouts,
      },
      {
        updateParamsBeforeShow: (_) => _(_, _, _, _),
        onClose: () => _.fnOnClose && _.fnOnClose(),
      },
    );
  _(
    _,
    `click`,
    _.useCallback(() => {
      _.bHideMainWindowForPopouts && _?.SteamClient.Window.BringToFront();
    }, [_.bHideMainWindowForPopouts, _]),
  );
  let _ = _?.bHideActions,
    _ =
      typeof _?.nDragAreaHeight == `number`
        ? {
            height: _.nDragAreaHeight,
          }
        : void 0;
  return _
    ? _(
        (0, _.jsx)(_, {
          ownerWindow: _,
          children: (0, _.jsxs)(`div`, {
            className: `PopupFullWindow`,
            onContextMenu: _,
            children: [
              (0, _.jsx)(_, {
                hideMin: !0,
                hideMax: !0,
                popup: _,
                hideActions: _,
                style: _,
              }),
              (0, _.jsx)(_, {
                browserInfo: _.browserContext,
                bCenterPopupsOnWindow: _.bCenterOnWindow,
                children: (0, _.jsx)(_.Suspense, {
                  fallback: null,
                  children: _.element,
                }),
              }),
            ],
          }),
        }),
        _,
      )
    : null;
}
function _(_, _, _, _) {
  let _,
    _,
    _ = _.popupWidth || 500,
    _ = _.popupHeight || 400,
    _;
  if (_.IN_CLIENT && _?.SteamClient?.Browser?.GetBrowserID)
    _ = _.SteamClient.Browser.GetBrowserID();
  else {
    let _ = _.screen;
    ((_ = (_.availWidth - _) / 2), (_ = (_.availHeight - _) / 2));
    let _ = _;
    _.availLeft !== void 0 &&
      _.availTop !== void 0 &&
      ((_ += _.availLeft), (_ += _.availTop));
  }
  return {
    ..._,
    dimensions: {
      width: _,
      height: _,
      left: _,
      top: _,
    },
    center_on_window: _.bCenterOnWindow ? _ : void 0,
    window_opener_id: _,
  };
}
var _ = (0, _.createContext)(!1);
function _(_) {
  let { ModalManager: _ } = _,
    [_, _] = _.useState(void 0),
    [_, _] = _.useState(!0),
    _ = _.useCallback(() => {
      _.startTransition(() => {
        _(!0);
      });
    }, []);
  (_.useEffect(() => _.RegisterMeasureModalCallback(_).Unregister, [_, _]),
    _.useLayoutEffect(() => {
      _ ||
        _.startTransition(() => {
          (_(_.TakeMeasureModalRequest()), _(!1));
        });
    }, [_, _, _]));
  let _ = _.useCallback((_) => {
    _.startTransition(() => {
      _((_) => (_ === _ ? void 0 : _));
    });
  }, []);
  return _
    ? (0, _.jsx)(
        _,
        {
          onMeasureComplete: _,
          request: _,
        },
        _._,
      )
    : null;
}
function _(_) {
  let [_, _] = _.useState(),
    _ = _().ownerWindow;
  return (
    _.useLayoutEffect(() => {
      let _ = _.document.body,
        _ = _.document.createElement(`div`);
      return (
        (_.style.position = `absolute`),
        (_.style.visibility = `hidden`),
        _.appendChild(_),
        _(_),
        () => {
          _.removeChild(_);
        }
      );
    }, [_]),
    _
      ? _.createPortal(
          (0, _.jsx)(_, {
            ..._,
            elContainer: _,
          }),
          _,
        )
      : null
  );
}
function _(_) {
  let { elContainer: _, onMeasureComplete: _, request: _ } = _;
  return (
    _.useEffect(() => {
      let _ = !1,
        _ = (_) => {
          _ ||= (_.fnResults(_), _(_), !0);
        };
      return (_(_, _.promiseContentReady).then(_), () => _(void 0));
    }, [_, _, _]),
    (0, _.jsx)(_.Provider, {
      value: !0,
      children: (0, _.jsx)(_, {
        children: _.rctToMeasure,
      }),
    })
  );
}
async function _(_, _) {
  _ && (await _);
  let _ = document;
  _.IN_STEAMUI && _.fonts && (await _.fonts.ready);
  let _ = _.getBoundingClientRect();
  return {
    height: Math.ceil(_.height),
    width: Math.ceil(_.width),
  };
}
var _ = class _ {
    key;
    static sm_lastKey = 0;
    ModalClosedCallback = new _();
    constructor() {
      this.key = `Modal_${_.sm_lastKey++}`;
    }
  },
  _ = class extends _ {
    element;
    ModalUpdatedCallback = new _();
    constructor(_) {
      (super(), (this.element = _));
    }
    UpdateModal(_) {
      ((this.element = _), this.ModalUpdatedCallback.Dispatch());
    }
  },
  _ = class extends _ {
    m_OnElementReadyCallbacks = new _();
    m_OnActiveModalCallbacks = new _();
    constructor() {
      super();
    }
    get OnElementReadyCallbacks() {
      return this.m_OnElementReadyCallbacks;
    }
    get OnModalActiveCallbacks() {
      return this.m_OnActiveModalCallbacks;
    }
    RefModalElement(_) {
      _ && this.m_OnElementReadyCallbacks.Dispatch(_);
    }
    SetActive(_) {
      this.m_OnActiveModalCallbacks.Dispatch(_);
    }
  };
_([_], _.prototype, `RefModalElement`, null);
var _ = class extends _ {
    m_strName;
    m_modalProps;
    m_options;
    constructor(_, _, _, _) {
      (super(_),
        (this.m_strName = _),
        (this.m_modalProps = _),
        (this.m_options = _));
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
  _ = class {
    m_bUsePopups = !0;
    m_bOnlyPopups = !1;
    m_bCenterPopupsOnWindow = !1;
    m_rgModals = [];
    m_OnModalCountChangedCallbacks = new _();
    m_OnModalShownCallbacks = new _();
    m_OnModalHiddenCallbacks = new _();
    m_cMountedOverlays = 0;
    m_rgMeasureModalRequests = [];
    m_nMeasureRequestID = 0;
    m_OnMeasureModal = new _();
    m_rgLegacyPopupModals = [];
    m_OnLegacyPopupModalCountChanged = new _();
    m_browserInfo;
    get ModalCountChangedCallbacks() {
      return this.m_OnModalCountChangedCallbacks;
    }
    get LegacyPopupModalCountChangedCallbacks() {
      return this.m_OnLegacyPopupModalCountChanged;
    }
    RegisterOnModalShownCallback(_) {
      return this.m_OnModalShownCallbacks.Register(_);
    }
    RegisterOnModalHiddenCallback(_) {
      return this.m_OnModalHiddenCallbacks.Register(_);
    }
    RegisterMeasureModalCallback(_) {
      return this.m_OnMeasureModal.Register(_);
    }
    TakeMeasureModalRequest() {
      if (this.m_rgMeasureModalRequests.length)
        return this.m_rgMeasureModalRequests.shift();
    }
    RegisterOverlay(_) {
      (_(
        this.m_cMountedOverlays == 0,
        `Duplicate modal DialogOverlay; modals will appear in both`,
      ),
        this.m_cMountedOverlays++);
      let _ = this.m_OnModalCountChangedCallbacks.Register(_);
      return () => {
        (this.m_cMountedOverlays--, _.Unregister());
      };
    }
    OnModalCountChanged(_) {
      (_ == `show` &&
        this.m_cMountedOverlays == 0 &&
        window.setTimeout(() => {
          _(
            this.m_cMountedOverlays > 0,
            `Modal was shown but ModalManager has no associated DialogOverlay`,
          );
        }, 50),
        this.m_OnModalCountChangedCallbacks.Dispatch(this.m_rgModals.length),
        _ == `show`
          ? this.m_OnModalShownCallbacks.Dispatch(this.m_rgModals.length)
          : _ == `hide` &&
            this.m_OnModalHiddenCallbacks.Dispatch(this.m_rgModals.length));
    }
    get modals() {
      return this.m_rgModals;
    }
    get active_modal() {
      if (this.m_rgModals.length)
        return this.m_rgModals[this.m_rgModals.length - 1];
    }
    ShowModal(_) {
      return this.ShowModalInternal(_);
    }
    CloseLegacyModals() {
      for (let _ of this.m_rgModals.filter((_) => _ instanceof _))
        this.RemoveModal(_);
    }
    RemoveModal(_) {
      let _ = this.m_rgModals.indexOf(_);
      (_ != -1 && this.m_rgModals.splice(_, 1),
        _.ModalClosedCallback.Dispatch(),
        this.OnModalCountChanged(`hide`));
    }
    ShowModalInternal(_) {
      let _ = new _(_);
      this.m_rgModals.push(_);
      let _ = {
        Close: () => {
          this.RemoveModal(_);
        },
        Update: (_) => {
          _.UpdateModal(_);
        },
        ClosedPromise: new Promise((_) => {
          let _ = _.ModalClosedCallback.Register(() => {
            (_(), _.Unregister());
          });
        }),
      };
      return (this.OnModalCountChanged(`show`), _);
    }
    ShowPortalModal() {
      _(
        !this.m_bOnlyPopups,
        `Attempting to show modal in popup-only modal manager; will not display.`,
      );
      let _ = new _();
      return (
        this.m_rgModals.push(_),
        this.OnModalCountChanged(`show`),
        {
          key: _.key,
          Close: () => {
            this.RemoveModal(_);
          },
          OnElementReadyCallbacks: _.OnElementReadyCallbacks,
          OnModalActiveCallbacks: _.OnModalActiveCallbacks,
        }
      );
    }
    SetUsePopups(_) {
      this.m_bUsePopups = _;
    }
    BUsePopups() {
      return this.m_bUsePopups || this.m_bOnlyPopups;
    }
    SetOnlyPopups(_) {
      this.m_bOnlyPopups = _;
    }
    BOnlyPopups() {
      return this.m_bOnlyPopups;
    }
    SetBrowserInfo(_) {
      this.m_browserInfo = _;
    }
    GetBrowserInfo() {
      return this.m_browserInfo;
    }
    SetCenterPopupsOnWindow(_) {
      this.m_bCenterPopupsOnWindow = _;
    }
    BCenterPopupsOnWindow() {
      return this.m_bCenterPopupsOnWindow;
    }
    RequestModalMeasure(_, _, _) {
      (this.m_rgMeasureModalRequests.push({
        _: this.m_nMeasureRequestID++,
        rctToMeasure: _,
        fnResults: _,
        promiseContentReady: _,
      }),
        this.m_OnMeasureModal.Dispatch());
    }
    get legacy_popup_modals() {
      return this.m_rgLegacyPopupModals;
    }
    ShowLegacyPopupModal(_, _, _, _) {
      let _ = () => {
          let _ = this.m_rgLegacyPopupModals.indexOf(_);
          (_ != -1 && this.m_rgLegacyPopupModals.splice(_, 1),
            this.m_OnLegacyPopupModalCountChanged.Dispatch(
              this.m_rgLegacyPopupModals.length,
            ),
            _.ModalClosedCallback.Dispatch(),
            _.fnOnClose && _.fnOnClose());
        },
        _ = new _(
          _,
          _,
          {
            ..._,
            fnOnClose: _,
          },
          {
            bCenterOnWindow: this.m_bCenterPopupsOnWindow,
            ..._,
          },
        );
      return (
        this.m_rgLegacyPopupModals.push(_),
        this.m_OnLegacyPopupModalCountChanged.Dispatch(
          this.m_rgLegacyPopupModals.length,
        ),
        {
          Close: _,
          Update: (_) => {
            _.UpdateModal(_);
          },
          ClosedPromise: new Promise((_) => {
            let _ = _.ModalClosedCallback.Register(() => {
              (_(), _.Unregister());
            });
          }),
        }
      );
    }
  },
  _ = new (class {
    m_mapModalManager = new WeakMap();
    GetModalManager(_) {
      let _ = this.m_mapModalManager.get(_);
      return (
        _ ||
          (console.assert(
            !1,
            `Early access to modal manager, creating one for ${_.document.title}`,
          ),
          (_ = new _()),
          this.m_mapModalManager.set(_, _)),
        _
      );
    }
    RegisterModalManager(_, _) {
      _(
        !this.m_mapModalManager.has(_) || _ == window,
        `Stomping CModalManager for ${_.document.title}!`,
      );
      let _ = this.m_mapModalManager.get(_);
      return (
        this.m_mapModalManager.set(_, _),
        () => {
          _
            ? this.m_mapModalManager.set(_, _)
            : this.m_mapModalManager.delete(_);
        }
      );
    }
    UnregisterModalManager(_) {
      this.m_mapModalManager.delete(_);
    }
  })(),
  _ = `RC476IADSfM-`,
  _ = `djO4HBSaVEk-`;
function _(_) {
  _.useEffect(() => {
    if (_)
      return (
        document.body.classList.add(_), () => document.body.classList.remove(_)
      );
  }, [_]);
}
function _(_) {
  let _ = _().ownerWindow,
    _ = _(),
    _ = _.useCallback(() => {
      _?.SteamClient?.Window && _.SteamClient.Window.BringToFront();
    }, [_]);
  (_.useEffect(() => _.RegisterOverlay(_), [_, _]),
    _.useEffect(() => _.RegisterOnModalShownCallback(_).Unregister, [_, _]));
}
function _(_, _) {
  return _(
    (_) => {
      if (!_ || !_) return;
      let _ = _.ownerDocument.defaultView;
      return _.RegisterModalManager(_, _);
    },
    [_],
  );
}
function _(_) {
  let {
      ModalManager: _,
      bRegisterModalManager: _ = !0,
      DialogWrapper: _,
      rctActiveContextMenus: _,
      bUseDialogElement: _ = !0,
      style: _,
      ..._
    } = _,
    _ = _.modals,
    _ = _ && !!_.length,
    _ = _.active_modal;
  (_(_), _(_));
  let _ = _(_, _),
    _ = null,
    _ = !_;
  return (
    _ && _.length
      ? (_ = _.map((_) => {
          let _ = _ == _,
            _ = {
              key: _.key,
              active: _,
              rctActiveContextMenus: _ && _ ? _ : void 0,
            };
          if (_ instanceof _)
            return (0, _.createElement)(_, {
              ..._,
              key: _.key,
              modal: _,
              Component: _ ?? _,
            });
          if (_ instanceof _)
            return (0, _.createElement)(_, {
              ..._,
              key: _.key,
              modal: _,
              bUseDialogElement: _,
            });
        }))
      : ((_ = !0),
        (_ = {
          ..._,
          display: `none`,
        })),
    (0, _.jsxs)(_.Fragment, {
      children: [
        (0, _.jsxs)(_, {
          children: [
            (0, _.jsxs)(`div`, {
              ..._,
              style: _,
              ref: _,
              className: _(_.className, `FullModalOverlay`),
              children: [
                (0, _.jsx)(`div`, {
                  className: `ModalOverlayContent ModalOverlayBackground`,
                }),
                _,
              ],
            }),
            _ && _,
          ],
        }),
        (0, _.jsx)(_, {
          ModalManager: _,
        }),
        (0, _.jsx)(_, {
          ModalManager: _,
        }),
      ],
    })
  );
}
function _(_) {
  let {
    modal: _,
    rctActiveContextMenus: _,
    active: _,
    bUseDialogElement: _,
  } = _;
  _.useEffect(() => {
    if (_)
      return (
        _.SetActive(_),
        () => {
          _.SetActive(!1);
        }
      );
  }, [_, _]);
  let _ = (0, _.jsxs)(_, {
    children: [
      (0, _.jsx)(`div`, {
        className: _(`ModalOverlayContent`, _ ? `active` : `inactive`),
        ref: _.RefModalElement,
      }),
      _,
    ],
  });
  return _
    ? (0, _.jsx)(_, {
        active: _,
        children: _,
      })
    : _;
}
function _(_) {
  let { modal: _, active: _, rctActiveContextMenus: _, Component: _ } = _,
    _ = _();
  return (
    _(_.ModalUpdatedCallback, _),
    (0, _.jsx)(_, {
      children: (0, _.jsxs)(_, {
        className: _(`ModalOverlayContent`, _ ? `active` : `inactive`),
        active: _,
        modalKey: _.key,
        children: [_, _.element],
      }),
    })
  );
}
function _(_) {
  let { className: _, active: _, children: _ } = _;
  return (0, _.jsx)(_, {
    active: _,
    children: (0, _.jsx)(`div`, {
      className: _,
      tabIndex: -1,
      children: _,
    }),
  });
}
function _(_) {
  let { active: _, children: _ } = _,
    _ = _.useRef(null),
    [_, _] = _.useState(!1);
  return (
    _.useLayoutEffect(() => {
      _ && !_ ? _(!0) : !_ && _ && _.current?.close();
    }, [_, _]),
    _.useLayoutEffect(() => {
      _ && _.current.showModal();
    }, [_]),
    (0, _.jsx)(`dialog`, {
      ref: _,
      className: _,
      onClose: () => _(!1),
      onCancel: (_) => _.preventDefault(),
      children: _,
    })
  );
}
function _(_) {
  let { ModalManager: _ } = _,
    _ = _();
  return (
    _(_.LegacyPopupModalCountChangedCallbacks, _),
    (0, _.jsx)(_.Fragment, {
      children: _.legacy_popup_modals.map((_) =>
        (0, _.jsx)(
          _,
          {
            Modal: _,
          },
          _.key,
        ),
      ),
    })
  );
}
var _ = _.createContext({}),
  _ = _.memo(function (_) {
    let {
        children: _,
        bRenderOverlayAtRoot: _,
        refModalManager: _,
        DialogWrapper: _,
        bUseDialogElement: _ = !0,
        ContextMenuComponent: _ = _,
        refContextMenuManager: _,
        browserInfo: _,
        bUsePopups: _,
        bOnlyPopups: _,
        bCenterPopupsOnWindow: _,
        bRegisterManagersWithWindow: _ = !0,
        ..._
      } = _,
      _ = _.useRef(void 0);
    _.current ||= new _();
    let _ = (0, _.jsx)(_, {
      ..._,
      DialogWrapper: _,
      ModalManager: _.current,
      bUseDialogElement: _,
      bRegisterModalManager: _,
      rctActiveContextMenus: (0, _.jsx)(_, {}),
    });
    (_.bRenderOverlayAtRoot &&
      typeof document < `u` &&
      `body` in document &&
      (_ = _.createPortal(_, document.body)),
      _(_, _.current),
      _ !== void 0 && _.current?.SetUsePopups(_),
      _ !== void 0 && _.current?.SetCenterPopupsOnWindow(_),
      _ !== void 0 && _.current?.SetOnlyPopups(_),
      _.current.SetBrowserInfo(_));
    let _ = _.useMemo(
      () => ({
        ModalManager: _.current,
        DialogWrapper: _,
      }),
      [_],
    );
    return (0, _.jsx)(_.Provider, {
      value: _,
      children: (0, _.jsxs)(_, {
        refContextMenuManager: _,
        bRegisterMenuManager: _,
        children: [
          (0, _.jsx)(_, {
            children: _,
          }),
          _.children,
        ],
      }),
    });
  });
function _() {
  return _.useContext(_).ModalManager;
}
function _(_) {
  let _ = _();
  _.useEffect(() => {
    if (_) return _.RegisterModalManager(_, _);
  }, [_, _]);
}
var _ = class {
    constructor() {
      ((this.listeners = new Set()),
        (this.subscribe = this.subscribe.bind(this)));
    }
    subscribe(_) {
      return (
        this.listeners.add(_),
        this.onSubscribe(),
        () => {
          (this.listeners.delete(_), this.onUnsubscribe());
        }
      );
    }
    hasListeners() {
      return this.listeners.size > 0;
    }
    onSubscribe() {}
    onUnsubscribe() {}
  },
  _ = typeof window > `u` || `Deno` in globalThis;
function _() {}
function _(_, _) {
  return typeof _ == `function` ? _(_) : _;
}
function _(_) {
  return typeof _ == `number` && _ >= 0 && _ !== 1 / 0;
}
function _(_, _) {
  return Math.max(_ + (_ || 0) - Date.now(), 0);
}
function _(_, _) {
  return typeof _ == `function` ? _(_) : _;
}
function _(_, _) {
  return typeof _ == `function` ? _(_) : _;
}
function _(_, _) {
  let {
    type: _ = `all`,
    exact: _,
    fetchStatus: _,
    predicate: _,
    queryKey: _,
    stale: _,
  } = _;
  if (_) {
    if (_) {
      if (_.queryHash !== _(_, _.options)) return !1;
    } else if (!_(_.queryKey, _)) return !1;
  }
  if (_ !== `all`) {
    let _ = _.isActive();
    if ((_ === `active` && !_) || (_ === `inactive` && _)) return !1;
  }
  return !(
    (typeof _ == `boolean` && _.isStale() !== _) ||
    (_ && _ !== _.state.fetchStatus) ||
    (_ && !_(_))
  );
}
function _(_, _) {
  let { exact: _, status: _, predicate: _, mutationKey: _ } = _;
  if (_) {
    if (!_.options.mutationKey) return !1;
    if (_) {
      if (_(_.options.mutationKey) !== _(_)) return !1;
    } else if (!_(_.options.mutationKey, _)) return !1;
  }
  return !((_ && _.state.status !== _) || (_ && !_(_)));
}
function _(_, _) {
  return (_?.queryKeyHashFn || _)(_);
}
function _(_) {
  return JSON.stringify(_, (_, _) =>
    _(_)
      ? Object.keys(_)
          .sort()
          .reduce((_, _) => ((_[_] = _[_]), _), {})
      : _,
  );
}
function _(_, _) {
  return _ === _
    ? !0
    : typeof _ == typeof _ &&
        _ &&
        _ &&
        typeof _ == `object` &&
        typeof _ == `object`
      ? !Object.keys(_).some((_) => !_(_[_], _[_]))
      : !1;
}
function _(_, _) {
  if (_ === _) return _;
  let _ = _(_) && _(_);
  if (_ || (_(_) && _(_))) {
    let _ = _ ? _ : Object.keys(_),
      _ = _.length,
      _ = _ ? _ : Object.keys(_),
      _ = _.length,
      _ = _ ? [] : {},
      _ = 0;
    for (let _ = 0; _ < _; _++) {
      let _ = _ ? _ : _[_];
      ((!_ && _.includes(_)) || _) && _[_] === void 0 && _[_] === void 0
        ? ((_[_] = void 0), _++)
        : ((_[_] = _(_[_], _[_])), _[_] === _[_] && _[_] !== void 0 && _++);
    }
    return _ === _ && _ === _ ? _ : _;
  }
  return _;
}
function _(_) {
  return Array.isArray(_) && _.length === Object.keys(_).length;
}
function _(_) {
  if (!_(_)) return !1;
  let _ = _.constructor;
  if (_ === void 0) return !0;
  let _ = _.prototype;
  return !(
    !_(_) ||
    !_.hasOwnProperty(`isPrototypeOf`) ||
    Object.getPrototypeOf(_) !== Object.prototype
  );
}
function _(_) {
  return Object.prototype.toString.call(_) === `[object Object]`;
}
function _(_) {
  return new Promise((_) => {
    setTimeout(_, _);
  });
}
function _(_, _, _) {
  return typeof _.structuralSharing == `function`
    ? _.structuralSharing(_, _)
    : _.structuralSharing === !1
      ? _
      : _(_, _);
}
function _(_, _, _ = 0) {
  let _ = [..._, _];
  return _ && _.length > _ ? _.slice(1) : _;
}
function _(_, _, _ = 0) {
  let _ = [_, ..._];
  return _ && _.length > _ ? _.slice(0, -1) : _;
}
var _ = Symbol();
function _(_, _) {
  return !_.queryFn && _?.initialPromise
    ? () => _.initialPromise
    : !_.queryFn || _.queryFn === _
      ? () => Promise.reject(Error(`Missing queryFn: '${_.queryHash}'`))
      : _.queryFn;
}
var _ = new (class extends _ {
    #e;
    #t;
    #n;
    constructor() {
      (super(),
        (this.#n = (_) => {
          if (!_ && window.addEventListener) {
            let _ = () => _();
            return (
              window.addEventListener(`visibilitychange`, _, !1),
              () => {
                window.removeEventListener(`visibilitychange`, _);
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
    setEventListener(_) {
      ((this.#n = _),
        this.#t?.(),
        (this.#t = _((_) => {
          typeof _ == `boolean` ? this.setFocused(_) : this.onFocus();
        })));
    }
    setFocused(_) {
      this.#e !== _ && ((this.#e = _), this.onFocus());
    }
    onFocus() {
      let _ = this.isFocused();
      this.listeners.forEach((_) => {
        _(_);
      });
    }
    isFocused() {
      return typeof this.#e == `boolean`
        ? this.#e
        : globalThis.document?.visibilityState !== `hidden`;
    }
  })(),
  _ = new (class extends _ {
    #e = !0;
    #t;
    #n;
    constructor() {
      (super(),
        (this.#n = (_) => {
          if (!_ && window.addEventListener) {
            let _ = () => _(!0),
              _ = () => _(!1);
            return (
              window.addEventListener(`online`, _, !1),
              window.addEventListener(`offline`, _, !1),
              () => {
                (window.removeEventListener(`online`, _),
                  window.removeEventListener(`offline`, _));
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
    setEventListener(_) {
      ((this.#n = _), this.#t?.(), (this.#t = _(this.setOnline.bind(this))));
    }
    setOnline(_) {
      this.#e !== _ &&
        ((this.#e = _),
        this.listeners.forEach((_) => {
          _(_);
        }));
    }
    isOnline() {
      return this.#e;
    }
  })();
function _() {
  let _,
    _,
    _ = new Promise((_, _) => {
      ((_ = _), (_ = _));
    });
  ((_.status = `pending`), _.catch(() => {}));
  function _(_) {
    (Object.assign(_, _), delete _.resolve, delete _.reject);
  }
  return (
    (_.resolve = (_) => {
      (_({
        status: `fulfilled`,
        value: _,
      }),
        _(_));
    }),
    (_.reject = (_) => {
      (_({
        status: `rejected`,
        reason: _,
      }),
        _(_));
    }),
    _
  );
}
function _(_) {
  return Math.min(1e3 * 2 ** _, 3e4);
}
function _(_) {
  return (_ ?? `online`) !== `online` || _.isOnline();
}
var _ = class extends Error {
  constructor(_) {
    (super(`CancelledError`),
      (this.revert = _?.revert),
      (this.silent = _?.silent));
  }
};
function _(_) {
  return _ instanceof _;
}
function _(_) {
  let _ = !1,
    _ = 0,
    _ = !1,
    _,
    _ = _(),
    _ = (_) => {
      _ || (_(new _(_)), _.abort?.());
    },
    _ = () => {
      _ = !0;
    },
    _ = () => {
      _ = !1;
    },
    _ = () =>
      _.isFocused() &&
      (_.networkMode === `always` || _.isOnline()) &&
      _.canRun(),
    _ = () => _(_.networkMode) && _.canRun(),
    _ = (_) => {
      _ || ((_ = !0), _.onSuccess?.(_), _?.(), _.resolve(_));
    },
    _ = (_) => {
      _ || ((_ = !0), _.onError?.(_), _?.(), _.reject(_));
    },
    _ = () =>
      new Promise((_) => {
        ((_ = (_) => {
          (_ || _()) && _(_);
        }),
          _.onPause?.());
      }).then(() => {
        ((_ = void 0), _ || _.onContinue?.());
      }),
    _ = () => {
      if (_) return;
      let _,
        _ = _ === 0 ? _.initialPromise : void 0;
      try {
        _ = _ ?? _._();
      } catch (_) {
        _ = Promise.reject(_);
      }
      Promise.resolve(_)
        .then(_)
        .catch((_) => {
          if (_) return;
          let _ = _.retry ?? (_ ? 0 : 3),
            _ = _.retryDelay ?? _,
            _ = typeof _ == `function` ? _(_, _) : _,
            _ =
              _ === !0 ||
              (typeof _ == `number` && _ < _) ||
              (typeof _ == `function` && _(_, _));
          _ || !_
            ? _(_)
            : (_++,
              _.onFail?.(_, _),
              _(_)
                .then(() => (_() ? void 0 : _()))
                .then(() => {
                  _ ? _(_) : _();
                }));
        });
    };
  return {
    promise: _,
    cancel: _,
    continue: () => (_?.(), _),
    cancelRetry: _,
    continueRetry: _,
    canStart: _,
    start: () => (_() ? _() : _().then(_), _),
  };
}
function _() {
  let _ = [],
    _ = 0,
    _ = (_) => {
      _();
    },
    _ = (_) => {
      _();
    },
    _ = (_) => setTimeout(_, 0),
    _ = (_) => {
      _
        ? _.push(_)
        : _(() => {
            _(_);
          });
    },
    _ = () => {
      let _ = _;
      ((_ = []),
        _.length &&
          _(() => {
            _(() => {
              _.forEach((_) => {
                _(_);
              });
            });
          }));
    };
  return {
    batch: (_) => {
      let _;
      _++;
      try {
        _ = _();
      } finally {
        (_--, _ || _());
      }
      return _;
    },
    batchCalls:
      (_) =>
      (..._) => {
        _(() => {
          _(..._);
        });
      },
    schedule: _,
    setNotifyFunction: (_) => {
      _ = _;
    },
    setBatchNotifyFunction: (_) => {
      _ = _;
    },
    setScheduler: (_) => {
      _ = _;
    },
  };
}
var _ = _(),
  _ = class {
    #e;
    destroy() {
      this.clearGcTimeout();
    }
    scheduleGc() {
      (this.clearGcTimeout(),
        _(this.gcTime) &&
          (this.#e = setTimeout(() => {
            this.optionalRemove();
          }, this.gcTime)));
    }
    updateGcTime(_) {
      this.gcTime = Math.max(this.gcTime || 0, _ ?? (_ ? 1 / 0 : 3e5));
    }
    clearGcTimeout() {
      this.#e &&= (clearTimeout(this.#e), void 0);
    }
  },
  _ = class extends _ {
    #e;
    #t;
    #n;
    #r;
    #i;
    #a;
    constructor(_) {
      (super(),
        (this.#a = !1),
        (this.#i = _.defaultOptions),
        this.setOptions(_.options),
        (this.observers = []),
        (this.#n = _.cache),
        (this.queryKey = _.queryKey),
        (this.queryHash = _.queryHash),
        (this.#e = _(this.options)),
        (this.state = _.state ?? this.#e),
        this.scheduleGc());
    }
    get meta() {
      return this.options.meta;
    }
    get promise() {
      return this.#r?.promise;
    }
    setOptions(_) {
      ((this.options = {
        ...this.#i,
        ..._,
      }),
        this.updateGcTime(this.options.gcTime));
    }
    optionalRemove() {
      !this.observers.length &&
        this.state.fetchStatus === `idle` &&
        this.#n.remove(this);
    }
    setData(_, _) {
      let _ = _(this.state.data, _, this.options);
      return (
        this.#o({
          data: _,
          type: `success`,
          dataUpdatedAt: _?.updatedAt,
          manual: _?.manual,
        }),
        _
      );
    }
    setState(_, _) {
      this.#o({
        type: `setState`,
        state: _,
        setStateOptions: _,
      });
    }
    cancel(_) {
      let _ = this.#r?.promise;
      return (this.#r?.cancel(_), _ ? _.then(_).catch(_) : Promise.resolve());
    }
    destroy() {
      (super.destroy(),
        this.cancel({
          silent: !0,
        }));
    }
    reset() {
      (this.destroy(), this.setState(this.#e));
    }
    isActive() {
      return this.observers.some((_) => _(_.options.enabled, this) !== !1);
    }
    isDisabled() {
      return this.getObserversCount() > 0
        ? !this.isActive()
        : this.options.queryFn === _ ||
            this.state.dataUpdateCount + this.state.errorUpdateCount === 0;
    }
    isStale() {
      return this.state.isInvalidated
        ? !0
        : this.getObserversCount() > 0
          ? this.observers.some((_) => _.getCurrentResult().isStale)
          : this.state.data === void 0;
    }
    isStaleByTime(_ = 0) {
      return (
        this.state.isInvalidated ||
        this.state.data === void 0 ||
        !_(this.state.dataUpdatedAt, _)
      );
    }
    onFocus() {
      (this.observers
        .find((_) => _.shouldFetchOnWindowFocus())
        ?.refetch({
          cancelRefetch: !1,
        }),
        this.#r?.continue());
    }
    onOnline() {
      (this.observers
        .find((_) => _.shouldFetchOnReconnect())
        ?.refetch({
          cancelRefetch: !1,
        }),
        this.#r?.continue());
    }
    addObserver(_) {
      this.observers.includes(_) ||
        (this.observers.push(_),
        this.clearGcTimeout(),
        this.#n.notify({
          type: `observerAdded`,
          query: this,
          observer: _,
        }));
    }
    removeObserver(_) {
      this.observers.includes(_) &&
        ((this.observers = this.observers.filter((_) => _ !== _)),
        this.observers.length ||
          (this.#r &&
            (this.#a
              ? this.#r.cancel({
                  revert: !0,
                })
              : this.#r.cancelRetry()),
          this.scheduleGc()),
        this.#n.notify({
          type: `observerRemoved`,
          query: this,
          observer: _,
        }));
    }
    getObserversCount() {
      return this.observers.length;
    }
    invalidate() {
      this.state.isInvalidated ||
        this.#o({
          type: `invalidate`,
        });
    }
    fetch(_, _) {
      if (this.state.fetchStatus !== `idle`) {
        if (this.state.data !== void 0 && _?.cancelRefetch)
          this.cancel({
            silent: !0,
          });
        else if (this.#r) return (this.#r.continueRetry(), this.#r.promise);
      }
      if ((_ && this.setOptions(_), !this.options.queryFn)) {
        let _ = this.observers.find((_) => _.options.queryFn);
        _ && this.setOptions(_.options);
      }
      let _ = new AbortController(),
        _ = (_) => {
          Object.defineProperty(_, "signal", {
            enumerable: !0,
            get: () => ((this.#a = !0), _.signal),
          });
        },
        _ = {
          fetchOptions: _,
          options: this.options,
          queryKey: this.queryKey,
          state: this.state,
          fetchFn: () => {
            let _ = _(this.options, _),
              _ = {
                queryKey: this.queryKey,
                meta: this.meta,
              };
            return (
              _(_),
              (this.#a = !1),
              this.options.persister ? this.options.persister(_, _, this) : _(_)
            );
          },
        };
      (_(_),
        this.options.behavior?.onFetch(_, this),
        (this.#t = this.state),
        (this.state.fetchStatus === `idle` ||
          this.state.fetchMeta !== _.fetchOptions?.meta) &&
          this.#o({
            type: `fetch`,
            meta: _.fetchOptions?.meta,
          }));
      let _ = (_) => {
        ((_(_) && _.silent) ||
          this.#o({
            type: `error`,
            error: _,
          }),
          _(_) ||
            (this.#n.config.onError?.(_, this),
            this.#n.config.onSettled?.(this.state.data, _, this)),
          this.scheduleGc());
      };
      return (
        (this.#r = _({
          initialPromise: _?.initialPromise,
          _: _.fetchFn,
          abort: _.abort.bind(_),
          onSuccess: (_) => {
            if (_ === void 0) _(Error(`${this.queryHash} data is undefined`));
            else {
              try {
                this.setData(_);
              } catch (_) {
                _(_);
                return;
              }
              (this.#n.config.onSuccess?.(_, this),
                this.#n.config.onSettled?.(_, this.state.error, this),
                this.scheduleGc());
            }
          },
          onError: _,
          onFail: (_, _) => {
            this.#o({
              type: `failed`,
              failureCount: _,
              error: _,
            });
          },
          onPause: () => {
            this.#o({
              type: `pause`,
            });
          },
          onContinue: () => {
            this.#o({
              type: `continue`,
            });
          },
          retry: _.options.retry,
          retryDelay: _.options.retryDelay,
          networkMode: _.options.networkMode,
          canRun: () => !0,
        })),
        this.#r.start()
      );
    }
    #o(_) {
      let _ = (_) => {
        switch (_.type) {
          case `failed`:
            return {
              ..._,
              fetchFailureCount: _.failureCount,
              fetchFailureReason: _.error,
            };
          case `pause`:
            return {
              ..._,
              fetchStatus: `paused`,
            };
          case `continue`:
            return {
              ..._,
              fetchStatus: `fetching`,
            };
          case `fetch`:
            return {
              ..._,
              ..._(_.data, this.options),
              fetchMeta: _.meta ?? null,
            };
          case `success`:
            return {
              ..._,
              data: _.data,
              dataUpdateCount: _.dataUpdateCount + 1,
              dataUpdatedAt: _.dataUpdatedAt ?? Date.now(),
              error: null,
              isInvalidated: !1,
              status: `success`,
              ...(!_.manual && {
                fetchStatus: `idle`,
                fetchFailureCount: 0,
                fetchFailureReason: null,
              }),
            };
          case `error`:
            let _ = _.error;
            return _(_) && _.revert && this.#t
              ? {
                  ...this.#t,
                  fetchStatus: `idle`,
                }
              : {
                  ..._,
                  error: _,
                  errorUpdateCount: _.errorUpdateCount + 1,
                  errorUpdatedAt: Date.now(),
                  fetchFailureCount: _.fetchFailureCount + 1,
                  fetchFailureReason: _,
                  fetchStatus: `idle`,
                  status: `error`,
                };
          case `invalidate`:
            return {
              ..._,
              isInvalidated: !0,
            };
          case `setState`:
            return {
              ..._,
              ..._.state,
            };
        }
      };
      ((this.state = _(this.state)),
        _.batch(() => {
          (this.observers.forEach((_) => {
            _.onQueryUpdate();
          }),
            this.#n.notify({
              query: this,
              type: `updated`,
              action: _,
            }));
        }));
    }
  };
function _(_, _) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: _(_.networkMode) ? `fetching` : `paused`,
    ...(_ === void 0 && {
      error: null,
      status: `pending`,
    }),
  };
}
function _(_) {
  let _ = typeof _.initialData == `function` ? _.initialData() : _.initialData,
    _ = _ !== void 0,
    _ = _
      ? typeof _.initialDataUpdatedAt == `function`
        ? _.initialDataUpdatedAt()
        : _.initialDataUpdatedAt
      : 0;
  return {
    data: _,
    dataUpdateCount: 0,
    dataUpdatedAt: _ ? (_ ?? Date.now()) : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: _ ? `success` : `pending`,
    fetchStatus: `idle`,
  };
}
var _ = class extends _ {
    constructor(_ = {}) {
      (super(), (this.config = _), (this.#e = new Map()));
    }
    #e;
    build(_, _, _) {
      let _ = _.queryKey,
        _ = _.queryHash ?? _(_, _),
        _ = this.get(_);
      return (
        _ ||
          ((_ = new _({
            cache: this,
            queryKey: _,
            queryHash: _,
            options: _.defaultQueryOptions(_),
            state: _,
            defaultOptions: _.getQueryDefaults(_),
          })),
          this.add(_)),
        _
      );
    }
    add(_) {
      this.#e.has(_.queryHash) ||
        (this.#e.set(_.queryHash, _),
        this.notify({
          type: `added`,
          query: _,
        }));
    }
    remove(_) {
      let _ = this.#e.get(_.queryHash);
      _ &&
        (_.destroy(),
        _ === _ && this.#e.delete(_.queryHash),
        this.notify({
          type: `removed`,
          query: _,
        }));
    }
    clear() {
      _.batch(() => {
        this.getAll().forEach((_) => {
          this.remove(_);
        });
      });
    }
    get(_) {
      return this.#e.get(_);
    }
    getAll() {
      return [...this.#e.values()];
    }
    find(_) {
      let _ = {
        exact: !0,
        ..._,
      };
      return this.getAll().find((_) => _(_, _));
    }
    findAll(_ = {}) {
      let _ = this.getAll();
      return Object.keys(_).length > 0 ? _.filter((_) => _(_, _)) : _;
    }
    notify(_) {
      _.batch(() => {
        this.listeners.forEach((_) => {
          _(_);
        });
      });
    }
    onFocus() {
      _.batch(() => {
        this.getAll().forEach((_) => {
          _.onFocus();
        });
      });
    }
    onOnline() {
      _.batch(() => {
        this.getAll().forEach((_) => {
          _.onOnline();
        });
      });
    }
  },
  _ = class extends _ {
    #e;
    #t;
    #n;
    constructor(_) {
      (super(),
        (this.mutationId = _.mutationId),
        (this.#t = _.mutationCache),
        (this.#e = []),
        (this.state = _.state || _()),
        this.setOptions(_.options),
        this.scheduleGc());
    }
    setOptions(_) {
      ((this.options = _), this.updateGcTime(this.options.gcTime));
    }
    get meta() {
      return this.options.meta;
    }
    addObserver(_) {
      this.#e.includes(_) ||
        (this.#e.push(_),
        this.clearGcTimeout(),
        this.#t.notify({
          type: `observerAdded`,
          mutation: this,
          observer: _,
        }));
    }
    removeObserver(_) {
      ((this.#e = this.#e.filter((_) => _ !== _)),
        this.scheduleGc(),
        this.#t.notify({
          type: `observerRemoved`,
          mutation: this,
          observer: _,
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
    async execute(_) {
      this.#n = _({
        _: () =>
          this.options.mutationFn
            ? this.options.mutationFn(_)
            : Promise.reject(Error(`No mutationFn found`)),
        onFail: (_, _) => {
          this.#r({
            type: `failed`,
            failureCount: _,
            error: _,
          });
        },
        onPause: () => {
          this.#r({
            type: `pause`,
          });
        },
        onContinue: () => {
          this.#r({
            type: `continue`,
          });
        },
        retry: this.options.retry ?? 0,
        retryDelay: this.options.retryDelay,
        networkMode: this.options.networkMode,
        canRun: () => this.#t.canRun(this),
      });
      let _ = this.state.status === `pending`,
        _ = !this.#n.canStart();
      try {
        if (!_) {
          (this.#r({
            type: `pending`,
            variables: _,
            isPaused: _,
          }),
            await this.#t.config.onMutate?.(_, this));
          let _ = await this.options.onMutate?.(_);
          _ !== this.state.context &&
            this.#r({
              type: `pending`,
              context: _,
              variables: _,
              isPaused: _,
            });
        }
        let _ = await this.#n.start();
        return (
          await this.#t.config.onSuccess?.(_, _, this.state.context, this),
          await this.options.onSuccess?.(_, _, this.state.context),
          await this.#t.config.onSettled?.(
            _,
            null,
            this.state.variables,
            this.state.context,
            this,
          ),
          await this.options.onSettled?.(_, null, _, this.state.context),
          this.#r({
            type: `success`,
            data: _,
          }),
          _
        );
      } catch (_) {
        try {
          throw (
            await this.#t.config.onError?.(_, _, this.state.context, this),
            await this.options.onError?.(_, _, this.state.context),
            await this.#t.config.onSettled?.(
              void 0,
              _,
              this.state.variables,
              this.state.context,
              this,
            ),
            await this.options.onSettled?.(void 0, _, _, this.state.context),
            _
          );
        } finally {
          this.#r({
            type: `error`,
            error: _,
          });
        }
      } finally {
        this.#t.runNext(this);
      }
    }
    #r(_) {
      let _ = (_) => {
        switch (_.type) {
          case `failed`:
            return {
              ..._,
              failureCount: _.failureCount,
              failureReason: _.error,
            };
          case `pause`:
            return {
              ..._,
              isPaused: !0,
            };
          case `continue`:
            return {
              ..._,
              isPaused: !1,
            };
          case `pending`:
            return {
              ..._,
              context: _.context,
              data: void 0,
              failureCount: 0,
              failureReason: null,
              error: null,
              isPaused: _.isPaused,
              status: `pending`,
              variables: _.variables,
              submittedAt: Date.now(),
            };
          case `success`:
            return {
              ..._,
              data: _.data,
              failureCount: 0,
              failureReason: null,
              error: null,
              status: `success`,
              isPaused: !1,
            };
          case `error`:
            return {
              ..._,
              data: void 0,
              error: _.error,
              failureCount: _.failureCount + 1,
              failureReason: _.error,
              isPaused: !1,
              status: `error`,
            };
        }
      };
      ((this.state = _(this.state)),
        _.batch(() => {
          (this.#e.forEach((_) => {
            _.onMutationUpdate(_);
          }),
            this.#t.notify({
              mutation: this,
              type: `updated`,
              action: _,
            }));
        }));
    }
  };
function _() {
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
var _ = class extends _ {
  constructor(_ = {}) {
    (super(), (this.config = _), (this.#e = new Map()), (this.#t = Date.now()));
  }
  #e;
  #t;
  build(_, _, _) {
    let _ = new _({
      mutationCache: this,
      mutationId: ++this.#t,
      options: _.defaultMutationOptions(_),
      state: _,
    });
    return (this.add(_), _);
  }
  add(_) {
    let _ = _(_),
      _ = this.#e.get(_) ?? [];
    (_.push(_),
      this.#e.set(_, _),
      this.notify({
        type: `added`,
        mutation: _,
      }));
  }
  remove(_) {
    let _ = _(_);
    if (this.#e.has(_)) {
      let _ = this.#e.get(_)?.filter((_) => _ !== _);
      _ && (_.length === 0 ? this.#e.delete(_) : this.#e.set(_, _));
    }
    this.notify({
      type: `removed`,
      mutation: _,
    });
  }
  canRun(_) {
    let _ = this.#e.get(_(_))?.find((_) => _.state.status === `pending`);
    return !_ || _ === _;
  }
  runNext(_) {
    return (
      this.#e
        .get(_(_))
        ?.find((_) => _ !== _ && _.state.isPaused)
        ?.continue() ?? Promise.resolve()
    );
  }
  clear() {
    _.batch(() => {
      this.getAll().forEach((_) => {
        this.remove(_);
      });
    });
  }
  getAll() {
    return [...this.#e.values()].flat();
  }
  find(_) {
    let _ = {
      exact: !0,
      ..._,
    };
    return this.getAll().find((_) => _(_, _));
  }
  findAll(_ = {}) {
    return this.getAll().filter((_) => _(_, _));
  }
  notify(_) {
    _.batch(() => {
      this.listeners.forEach((_) => {
        _(_);
      });
    });
  }
  resumePausedMutations() {
    let _ = this.getAll().filter((_) => _.state.isPaused);
    return _.batch(() => Promise.all(_.map((_) => _.continue().catch(_))));
  }
};
function _(_) {
  return _.options.scope?._ ?? String(_.mutationId);
}
function _(_) {
  return {
    onFetch: (_, _) => {
      let _ = _.options,
        _ = _.fetchOptions?.meta?.fetchMore?.direction,
        _ = _.state.data?.pages || [],
        _ = _.state.data?.pageParams || [],
        _ = {
          pages: [],
          pageParams: [],
        },
        _ = 0,
        _ = async () => {
          let _ = !1,
            _ = (_) => {
              Object.defineProperty(_, "signal", {
                enumerable: !0,
                get: () => (
                  _.signal.aborted
                    ? (_ = !0)
                    : _.signal.addEventListener(`abort`, () => {
                        _ = !0;
                      }),
                  _.signal
                ),
              });
            },
            _ = _(_.options, _.fetchOptions),
            _ = async (_, _, _) => {
              if (_) return Promise.reject();
              if (_ == null && _.pages.length) return Promise.resolve(_);
              let _ = {
                queryKey: _.queryKey,
                pageParam: _,
                direction: _ ? `backward` : `forward`,
                meta: _.options.meta,
              };
              _(_);
              let _ = await _(_),
                { maxPages: _ } = _.options,
                _ = _ ? _ : _;
              return {
                pages: _(_.pages, _, _),
                pageParams: _(_.pageParams, _, _),
              };
            };
          if (_ && _.length) {
            let _ = _ === `backward`,
              _ = _ ? _ : _,
              _ = {
                pages: _,
                pageParams: _,
              };
            _ = await _(_, _(_, _), _);
          } else {
            let _ = _ ?? _.length;
            do {
              let _ = _ === 0 ? (_[0] ?? _.initialPageParam) : _(_, _);
              if (_ > 0 && _ == null) break;
              ((_ = await _(_, _)), _++);
            } while (_ < _);
          }
          return _;
        };
      _.fetchFn = _.options.persister
        ? () =>
            _.options.persister?.(
              _,
              {
                queryKey: _.queryKey,
                meta: _.options.meta,
                signal: _.signal,
              },
              _,
            )
        : _;
    },
  };
}
function _(_, { pages: _, pageParams: _ }) {
  let _ = _.length - 1;
  return _.length > 0 ? _.getNextPageParam(_[_], _, _[_], _) : void 0;
}
function _(_, { pages: _, pageParams: _ }) {
  return _.length > 0 ? _.getPreviousPageParam?.(_[0], _, _[0], _) : void 0;
}
var _ = class {
  #e;
  #t;
  #n;
  #r;
  #i;
  #a;
  #o;
  #s;
  constructor(_ = {}) {
    ((this.#e = _.queryCache || new _()),
      (this.#t = _.mutationCache || new _()),
      (this.#n = _.defaultOptions || {}),
      (this.#r = new Map()),
      (this.#i = new Map()),
      (this.#a = 0));
  }
  mount() {
    (this.#a++,
      this.#a === 1 &&
        ((this.#o = _.subscribe(async (_) => {
          _ && (await this.resumePausedMutations(), this.#e.onFocus());
        })),
        (this.#s = _.subscribe(async (_) => {
          _ && (await this.resumePausedMutations(), this.#e.onOnline());
        }))));
  }
  unmount() {
    (this.#a--,
      this.#a === 0 &&
        (this.#o?.(), (this.#o = void 0), this.#s?.(), (this.#s = void 0)));
  }
  isFetching(_) {
    return this.#e.findAll({
      ..._,
      fetchStatus: `fetching`,
    }).length;
  }
  isMutating(_) {
    return this.#t.findAll({
      ..._,
      status: `pending`,
    }).length;
  }
  getQueryData(_) {
    let _ = this.defaultQueryOptions({
      queryKey: _,
    });
    return this.#e.get(_.queryHash)?.state.data;
  }
  ensureQueryData(_) {
    let _ = this.getQueryData(_.queryKey);
    if (_ === void 0) return this.fetchQuery(_);
    {
      let _ = this.defaultQueryOptions(_),
        _ = this.#e.build(this, _);
      return (
        _.revalidateIfStale &&
          _.isStaleByTime(_(_.staleTime, _)) &&
          this.prefetchQuery(_),
        Promise.resolve(_)
      );
    }
  }
  getQueriesData(_) {
    return this.#e.findAll(_).map(({ queryKey: _, state: _ }) => [_, _.data]);
  }
  setQueryData(_, _, _) {
    let _ = this.defaultQueryOptions({
        queryKey: _,
      }),
      _ = this.#e.get(_.queryHash)?.state.data,
      _ = _(_, _);
    if (_ !== void 0)
      return this.#e.build(this, _).setData(_, {
        ..._,
        manual: !0,
      });
  }
  setQueriesData(_, _, _) {
    return _.batch(() =>
      this.#e
        .findAll(_)
        .map(({ queryKey: _ }) => [_, this.setQueryData(_, _, _)]),
    );
  }
  getQueryState(_) {
    let _ = this.defaultQueryOptions({
      queryKey: _,
    });
    return this.#e.get(_.queryHash)?.state;
  }
  removeQueries(_) {
    let _ = this.#e;
    _.batch(() => {
      _.findAll(_).forEach((_) => {
        _.remove(_);
      });
    });
  }
  resetQueries(_, _) {
    let _ = this.#e,
      _ = {
        type: `active`,
        ..._,
      };
    return _.batch(
      () => (
        _.findAll(_).forEach((_) => {
          _.reset();
        }),
        this.refetchQueries(_, _)
      ),
    );
  }
  cancelQueries(_ = {}, _ = {}) {
    let _ = {
        revert: !0,
        ..._,
      },
      _ = _.batch(() => this.#e.findAll(_).map((_) => _.cancel(_)));
    return Promise.all(_).then(_).catch(_);
  }
  invalidateQueries(_ = {}, _ = {}) {
    return _.batch(() => {
      if (
        (this.#e.findAll(_).forEach((_) => {
          _.invalidate();
        }),
        _.refetchType === `none`)
      )
        return Promise.resolve();
      let _ = {
        ..._,
        type: _.refetchType ?? _.type ?? `active`,
      };
      return this.refetchQueries(_, _);
    });
  }
  refetchQueries(_ = {}, _) {
    let _ = {
        ..._,
        cancelRefetch: _?.cancelRefetch ?? !0,
      },
      _ = _.batch(() =>
        this.#e
          .findAll(_)
          .filter((_) => !_.isDisabled())
          .map((_) => {
            let _ = _.fetch(void 0, _);
            return (
              _.throwOnError || (_ = _.catch(_)),
              _.state.fetchStatus === `paused` ? Promise.resolve() : _
            );
          }),
      );
    return Promise.all(_).then(_);
  }
  fetchQuery(_) {
    let _ = this.defaultQueryOptions(_);
    _.retry === void 0 && (_.retry = !1);
    let _ = this.#e.build(this, _);
    return _.isStaleByTime(_(_.staleTime, _))
      ? _.fetch(_)
      : Promise.resolve(_.state.data);
  }
  prefetchQuery(_) {
    return this.fetchQuery(_).then(_).catch(_);
  }
  fetchInfiniteQuery(_) {
    return ((_.behavior = _(_.pages)), this.fetchQuery(_));
  }
  prefetchInfiniteQuery(_) {
    return this.fetchInfiniteQuery(_).then(_).catch(_);
  }
  ensureInfiniteQueryData(_) {
    return ((_.behavior = _(_.pages)), this.ensureQueryData(_));
  }
  resumePausedMutations() {
    return _.isOnline() ? this.#t.resumePausedMutations() : Promise.resolve();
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
  setDefaultOptions(_) {
    this.#n = _;
  }
  setQueryDefaults(_, _) {
    this.#r.set(_(_), {
      queryKey: _,
      defaultOptions: _,
    });
  }
  getQueryDefaults(_) {
    let _ = [...this.#r.values()],
      _ = {};
    return (
      _.forEach((_) => {
        _(_, _.queryKey) &&
          (_ = {
            ..._,
            ..._.defaultOptions,
          });
      }),
      _
    );
  }
  setMutationDefaults(_, _) {
    this.#i.set(_(_), {
      mutationKey: _,
      defaultOptions: _,
    });
  }
  getMutationDefaults(_) {
    let _ = [...this.#i.values()],
      _ = {};
    return (
      _.forEach((_) => {
        _(_, _.mutationKey) &&
          (_ = {
            ..._,
            ..._.defaultOptions,
          });
      }),
      _
    );
  }
  defaultQueryOptions(_) {
    if (_._defaulted) return _;
    let _ = {
      ...this.#n.queries,
      ...this.getQueryDefaults(_.queryKey),
      ..._,
      _defaulted: !0,
    };
    return (
      (_.queryHash ||= _(_.queryKey, _)),
      _.refetchOnReconnect === void 0 &&
        (_.refetchOnReconnect = _.networkMode !== `always`),
      _.throwOnError === void 0 && (_.throwOnError = !!_.suspense),
      !_.networkMode && _.persister && (_.networkMode = `offlineFirst`),
      _.enabled !== !0 && _.queryFn === _ && (_.enabled = !1),
      _
    );
  }
  defaultMutationOptions(_) {
    return _?._defaulted
      ? _
      : {
          ...this.#n.mutations,
          ...(_?.mutationKey && this.getMutationDefaults(_.mutationKey)),
          ..._,
          _defaulted: !0,
        };
  }
  clear() {
    (this.#e.clear(), this.#t.clear());
  }
};
function _(_) {
  return _;
}
function _(_) {
  return {
    mutationKey: _.options.mutationKey,
    state: _.state,
    ...(_.options.scope && {
      scope: _.options.scope,
    }),
    ...(_.meta && {
      meta: _.meta,
    }),
  };
}
function _(_, _) {
  return {
    state: {
      ..._.state,
      ...(_.state.data !== void 0 && {
        data: _(_.state.data),
      }),
    },
    queryKey: _.queryKey,
    queryHash: _.queryHash,
    ...(_.state.status === `pending` && {
      promise: _.promise
        ?.then(_)
        .catch((_) => Promise.reject(Error(`redacted`))),
    }),
    ...(_.meta && {
      meta: _.meta,
    }),
  };
}
function _(_) {
  return _.state.isPaused;
}
function _(_) {
  return _.state.status === `success`;
}
function _(_, _ = {}) {
  let _ =
      _.shouldDehydrateMutation ??
      _.getDefaultOptions().dehydrate?.shouldDehydrateMutation ??
      _,
    _ = _.getMutationCache()
      .getAll()
      .flatMap((_) => (_(_) ? [_(_)] : [])),
    _ =
      _.shouldDehydrateQuery ??
      _.getDefaultOptions().dehydrate?.shouldDehydrateQuery ??
      _,
    _ = _.serializeData ?? _.getDefaultOptions().dehydrate?.serializeData ?? _;
  return {
    mutations: _,
    queries: _.getQueryCache()
      .getAll()
      .flatMap((_) => (_(_) ? [_(_, _)] : [])),
  };
}
function _(_, _, _) {
  if (typeof _ != `object` || !_) return;
  let _ = _.getMutationCache(),
    _ = _.getQueryCache(),
    _ =
      _?.defaultOptions?.deserializeData ??
      _.getDefaultOptions().hydrate?.deserializeData ??
      _,
    _ = _.mutations || [],
    _ = _.queries || [];
  (_.forEach(({ state: _, ..._ }) => {
    _.build(
      _,
      {
        ..._.getDefaultOptions().hydrate?.mutations,
        ..._?.defaultOptions?.mutations,
        ..._,
      },
      _,
    );
  }),
    _.forEach(
      ({ queryKey: _, state: _, queryHash: _, meta: _, promise: _ }) => {
        let _ = _.get(_),
          _ = _.data === void 0 ? _.data : _(_.data);
        if (_) {
          if (_.state.dataUpdatedAt < _.dataUpdatedAt) {
            let { fetchStatus: _, ..._ } = _;
            _.setState({
              ..._,
              data: _,
            });
          }
        } else
          _ = _.build(
            _,
            {
              ..._.getDefaultOptions().hydrate?.queries,
              ..._?.defaultOptions?.queries,
              queryKey: _,
              queryHash: _,
              meta: _,
            },
            {
              ..._,
              data: _,
              fetchStatus: `idle`,
            },
          );
        if (_) {
          let _ = Promise.resolve(_).then(_);
          _.fetch(void 0, {
            initialPromise: _,
          });
        }
      },
    ));
}
var _ = _.createContext(void 0),
  _ = ({ client: _, children: _ }) => (
    _.useEffect(
      () => (
        _.mount(),
        () => {
          _.unmount();
        }
      ),
      [_],
    ),
    (0, _.jsx)(_.Provider, {
      value: _,
      children: _,
    })
  ),
  _ = _.createContext(!1).Provider,
  _ = [`added`, `removed`, `updated`];
function _(_) {
  return _.includes(_);
}
async function _({
  queryClient: _,
  persister: _,
  maxAge: _ = 864e5,
  buster: _ = ``,
  hydrateOptions: _,
}) {
  try {
    let _ = await _.restoreClient();
    if (_) {
      if (_.timestamp) {
        let _ = Date.now() - _.timestamp > _,
          _ = _.buster !== _;
        _ || _ ? _.removeClient() : _(_, _.clientState, _);
      } else _.removeClient();
    }
  } catch {
    _.removeClient();
  }
}
async function _({
  queryClient: _,
  persister: _,
  buster: _ = ``,
  dehydrateOptions: _,
}) {
  let _ = {
    buster: _,
    timestamp: Date.now(),
    clientState: _(_, _),
  };
  await _.persistClient(_);
}
function _(_) {
  let _ = _.queryClient.getQueryCache().subscribe((_) => {
      _(_.type) && _(_);
    }),
    _ = _.queryClient.getMutationCache().subscribe((_) => {
      _(_.type) && _(_);
    });
  return () => {
    (_(), _());
  };
}
var _ = ({ client: _, children: _, persistOptions: _, onSuccess: _, ..._ }) => {
  let [_, _] = _.useState(!0),
    _ = _.useRef({
      persistOptions: _,
      onSuccess: _,
    }),
    _ = _.useRef(!1);
  return (
    _.useEffect(() => {
      _.current = {
        persistOptions: _,
        onSuccess: _,
      };
    }),
    _.useEffect(() => {
      let _ = {
        ..._.current.persistOptions,
        queryClient: _,
      };
      return (
        _.current ||
          ((_.current = !0),
          _(_).then(async () => {
            try {
              await _.current.onSuccess?.();
            } finally {
              _(!1);
            }
          })),
        _ ? void 0 : _(_)
      );
    }, [_, _]),
    (0, _.jsx)(_, {
      client: _,
      ..._,
      children: (0, _.jsx)(_, {
        value: _,
        children: _,
      }),
    })
  );
};
function _() {}
function _({
  storage: _,
  key: _ = `REACT_QUERY_OFFLINE_CACHE`,
  throttleTime: _ = 1e3,
  serialize: _ = JSON.stringify,
  deserialize: _ = JSON.parse,
  retry: _,
}) {
  if (_) {
    let _ = (_) => {
      try {
        _.setItem(_, _(_));
        return;
      } catch (_) {
        return _;
      }
    };
    return {
      persistClient: _((_) => {
        let _ = _,
          _ = _(_),
          _ = 0;
        for (; _ && _;)
          (_++,
            (_ = _?.({
              persistedClient: _,
              error: _,
              errorCount: _,
            })),
            _ && (_ = _(_)));
      }, _),
      restoreClient: () => {
        let _ = _.getItem(_);
        if (_) return _(_);
      },
      removeClient: () => {
        _.removeItem(_);
      },
    };
  }
  return {
    persistClient: _,
    restoreClient: _,
    removeClient: _,
  };
}
function _(_, _ = 100) {
  let _ = null,
    _;
  return function (..._) {
    ((_ = _),
      _ === null &&
        (_ = setTimeout(() => {
          (_(..._), (_ = null));
        }, _)));
  };
}
var _ = _.createContext(void 0).Provider;
function _(_) {
  let { useStorage: _, children: _ } = _,
    _,
    _;
  if (`useActiveCMInterface` in _) _ = _ = _.useActiveCMInterface;
  else if (`useActiveSteamInterface` in _) _ = _.useActiveSteamInterface;
  else
    return (
      _(
        _,
        `neither useActiveCMInterface nor useActiveSteamInterface were provided`,
      ),
      _
    );
  let _ = _.useMemo(
    () => ({
      useActiveSteamInterface: _,
      useActiveCMInterface: _,
      useStorage: _,
    }),
    [_, _, _],
  );
  return _.createElement(
    _,
    {
      value: _,
    },
    _,
  );
}
var _ = _.lazy(() =>
    _(
      () => import(`./chunk~8cde87c702.js`),
      __vite__mapDeps([0, 1, 2]),
      import.meta.url,
    ),
  ),
  _ = _.lazy(() =>
    _(
      () => import(`./chunk~0280da068b.js`),
      __vite__mapDeps([3, 1, 4]),
      import.meta.url,
    ),
  ),
  _ = new _({
    defaultOptions: {
      queries: {
        gcTime: 864e5,
        staleTime: 1 / 0,
      },
    },
  }),
  _ = _({
    storage: window.localStorage,
  }),
  _ = `v1`,
  _ = class extends _.Component {
    render() {
      return (0, _.jsx)(_, {
        children: (0, _.jsx)(_, {
          client: _,
          persistOptions: {
            persister: _,
            buster: _,
            maxAge: 6e4,
            dehydrateOptions: {
              shouldDehydrateQuery: (_) => _.meta?.persist,
            },
          },
          children: (0, _.jsx)(_, {
            useActiveSteamInterface: () => void 0,
            useStorage: () => void 0,
            children: (0, _.jsx)(_, {
              children: (0, _.jsx)(_, {
                basename: _.base(),
                children: (0, _.jsx)(_.Suspense, {
                  fallback: null,
                  children: (0, _.jsxs)(_, {
                    children: [
                      (0, _.jsx)(_, {
                        path: _.oldgods(),
                        component: _,
                      }),
                      (0, _.jsx)(_, {
                        path: _.cityneversleeps(),
                        component: _,
                      }),
                      (0, _.jsx)(_, {
                        path: _.other(`:page`),
                        render: () =>
                          (0, _.jsx)(_, {
                            _: _.base(),
                          }),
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
_ = _([_], _);
var _ = _,
  _ = _((_) => {
    function _(_, _) {
      var _ = _.length;
      _.push(_);
      _: for (; 0 < _;) {
        var _ = (_ - 1) >>> 1,
          _ = _[_];
        if (0 < _(_, _)) ((_[_] = _), (_[_] = _), (_ = _));
        else break _;
      }
    }
    function _(_) {
      return _.length === 0 ? null : _[0];
    }
    function _(_) {
      if (_.length === 0) return null;
      var _ = _[0],
        _ = _.pop();
      if (_ !== _) {
        _[0] = _;
        _: for (var _ = 0, _ = _.length, _ = _ >>> 1; _ < _;) {
          var _ = 2 * (_ + 1) - 1,
            _ = _[_],
            _ = _ + 1,
            _ = _[_];
          if (0 > _(_, _))
            _ < _ && 0 > _(_, _)
              ? ((_[_] = _), (_[_] = _), (_ = _))
              : ((_[_] = _), (_[_] = _), (_ = _));
          else if (_ < _ && 0 > _(_, _)) ((_[_] = _), (_[_] = _), (_ = _));
          else break _;
        }
      }
      return _;
    }
    function _(_, _) {
      var _ = _.sortIndex - _.sortIndex;
      return _ === 0 ? _._ - _._ : _;
    }
    if (
      ((_.unstable_now = void 0),
      typeof performance == `object` && typeof performance.now == `function`)
    ) {
      var _ = performance;
      _.unstable_now = function () {
        return _.now();
      };
    } else {
      var _ = Date,
        _ = _.now();
      _.unstable_now = function () {
        return _.now() - _;
      };
    }
    var _ = [],
      _ = [],
      _ = 1,
      _ = null,
      _ = 3,
      _ = !1,
      _ = !1,
      _ = !1,
      _ = !1,
      _ = typeof setTimeout == `function` ? setTimeout : null,
      _ = typeof clearTimeout == `function` ? clearTimeout : null,
      _ = typeof setImmediate < `u` ? setImmediate : null;
    function _(_) {
      for (var _ = _(_); _ !== null;) {
        if (_.callback === null) _(_);
        else if (_.startTime <= _)
          (_(_), (_.sortIndex = _.expirationTime), _(_, _));
        else break;
        _ = _(_);
      }
    }
    function _(_) {
      if (((_ = !1), _(_), !_)) {
        if (_(_) !== null) ((_ = !0), _ || ((_ = !0), _()));
        else {
          var _ = _(_);
          _ !== null && _(_, _.startTime - _);
        }
      }
    }
    var _ = !1,
      _ = -1,
      _ = 5,
      _ = -1;
    function _() {
      return _ ? !0 : !(_.unstable_now() - _ < _);
    }
    function _() {
      if (((_ = !1), _)) {
        var _ = _.unstable_now();
        _ = _;
        var _ = !0;
        try {
          _: {
            ((_ = !1), _ && ((_ = !1), _(_), (_ = -1)), (_ = !0));
            var _ = _;
            try {
              _: {
                for (
                  _(_), _ = _(_);
                  _ !== null && !(_.expirationTime > _ && _());
                ) {
                  var _ = _.callback;
                  if (typeof _ == `function`) {
                    ((_.callback = null), (_ = _.priorityLevel));
                    var _ = _(_.expirationTime <= _);
                    if (((_ = _.unstable_now()), typeof _ == `function`)) {
                      ((_.callback = _), _(_), (_ = !0));
                      break _;
                    }
                    (_ === _(_) && _(_), _(_));
                  } else _(_);
                  _ = _(_);
                }
                if (_ !== null) _ = !0;
                else {
                  var _ = _(_);
                  (_ !== null && _(_, _.startTime - _), (_ = !1));
                }
              }
              break _;
            } finally {
              ((_ = null), (_ = _), (_ = !1));
            }
            _ = void 0;
          }
        } finally {
          _ ? _() : (_ = !1);
        }
      }
    }
    var _;
    if (typeof _ == `function`)
      _ = function () {
        _(_);
      };
    else if (typeof MessageChannel < `u`) {
      var _ = new MessageChannel(),
        _ = _.port2;
      ((_.port1.onmessage = _),
        (_ = function () {
          _.postMessage(null);
        }));
    } else
      _ = function () {
        _(_, 0);
      };
    function _(_, _) {
      _ = _(function () {
        _(_.unstable_now());
      }, _);
    }
    ((_.unstable_IdlePriority = 5),
      (_.unstable_ImmediatePriority = 1),
      (_.unstable_LowPriority = 4),
      (_.unstable_NormalPriority = 3),
      (_.unstable_Profiling = null),
      (_.unstable_UserBlockingPriority = 2),
      (_.unstable_cancelCallback = function (_) {
        _.callback = null;
      }),
      (_.unstable_forceFrameRate = function (_) {
        0 > _ || 125 < _
          ? console.error(
              `forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`,
            )
          : (_ = 0 < _ ? Math.floor(1e3 / _) : 5);
      }),
      (_.unstable_getCurrentPriorityLevel = function () {
        return _;
      }),
      (_.unstable_next = function (_) {
        switch (_) {
          case 1:
          case 2:
          case 3:
            var _ = 3;
            break;
          default:
            _ = _;
        }
        var _ = _;
        _ = _;
        try {
          return _();
        } finally {
          _ = _;
        }
      }),
      (_.unstable_requestPaint = function () {
        _ = !0;
      }),
      (_.unstable_runWithPriority = function (_, _) {
        switch (_) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            _ = 3;
        }
        var _ = _;
        _ = _;
        try {
          return _();
        } finally {
          _ = _;
        }
      }),
      (_.unstable_scheduleCallback = function (_, _, _) {
        var _ = _.unstable_now();
        switch (
          (typeof _ == `object` && _
            ? ((_ = _.delay), (_ = typeof _ == `number` && 0 < _ ? _ + _ : _))
            : (_ = _),
          _)
        ) {
          case 1:
            var _ = -1;
            break;
          case 2:
            _ = 250;
            break;
          case 5:
            _ = 1073741823;
            break;
          case 4:
            _ = 1e4;
            break;
          default:
            _ = 5e3;
        }
        return (
          (_ = _ + _),
          (_ = {
            _: _++,
            callback: _,
            priorityLevel: _,
            startTime: _,
            expirationTime: _,
            sortIndex: -1,
          }),
          _ > _
            ? ((_.sortIndex = _),
              _(_, _),
              _(_) === null &&
                _ === _(_) &&
                (_ ? (_(_), (_ = -1)) : (_ = !0), _(_, _ - _)))
            : ((_.sortIndex = _),
              _(_, _),
              _ || _ || ((_ = !0), _ || ((_ = !0), _()))),
          _
        );
      }),
      (_.unstable_shouldYield = _),
      (_.unstable_wrapCallback = function (_) {
        var _ = _;
        return function () {
          var _ = _;
          _ = _;
          try {
            return _.apply(this, arguments);
          } finally {
            _ = _;
          }
        };
      }));
  }),
  _ = _((_, _) => {
    _.exports = _();
  }),
  _ = _((_) => {
    var _ = _(),
      _ = _(),
      _ = _();
    function _(_) {
      var _ = `https://react.dev/errors/` + _;
      if (1 < arguments.length) {
        _ += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var _ = 2; _ < arguments.length; _++)
          _ += `&args[]=` + encodeURIComponent(arguments[_]);
      }
      return (
        `Minified React error #` +
        _ +
        `; visit ` +
        _ +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function _(_) {
      return !(
        !_ ||
        (_.nodeType !== 1 && _.nodeType !== 9 && _.nodeType !== 11)
      );
    }
    function _(_) {
      var _ = _,
        _ = _;
      if (_.alternate) for (; _.return;) _ = _.return;
      else {
        _ = _;
        do ((_ = _), _.flags & 4098 && (_ = _.return), (_ = _.return));
        while (_);
      }
      return _.tag === 3 ? _ : null;
    }
    function _(_) {
      if (_.tag === 13) {
        var _ = _.memoizedState;
        if (
          (_ === null &&
            ((_ = _.alternate), _ !== null && (_ = _.memoizedState)),
          _ !== null)
        )
          return _.dehydrated;
      }
      return null;
    }
    function _(_) {
      if (_.tag === 31) {
        var _ = _.memoizedState;
        if (
          (_ === null &&
            ((_ = _.alternate), _ !== null && (_ = _.memoizedState)),
          _ !== null)
        )
          return _.dehydrated;
      }
      return null;
    }
    function _(_) {
      if (_(_) !== _) throw Error(_(188));
    }
    function _(_) {
      var _ = _.alternate;
      if (!_) {
        if (((_ = _(_)), _ === null)) throw Error(_(188));
        return _ === _ ? _ : null;
      }
      for (var _ = _, _ = _; ;) {
        var _ = _.return;
        if (_ === null) break;
        var _ = _.alternate;
        if (_ === null) {
          if (((_ = _.return), _ !== null)) {
            _ = _;
            continue;
          }
          break;
        }
        if (_.child === _.child) {
          for (_ = _.child; _;) {
            if (_ === _) return (_(_), _);
            if (_ === _) return (_(_), _);
            _ = _.sibling;
          }
          throw Error(_(188));
        }
        if (_.return !== _.return) ((_ = _), (_ = _));
        else {
          for (var _ = !1, _ = _.child; _;) {
            if (_ === _) {
              ((_ = !0), (_ = _), (_ = _));
              break;
            }
            if (_ === _) {
              ((_ = !0), (_ = _), (_ = _));
              break;
            }
            _ = _.sibling;
          }
          if (!_) {
            for (_ = _.child; _;) {
              if (_ === _) {
                ((_ = !0), (_ = _), (_ = _));
                break;
              }
              if (_ === _) {
                ((_ = !0), (_ = _), (_ = _));
                break;
              }
              _ = _.sibling;
            }
            if (!_) throw Error(_(189));
          }
        }
        if (_.alternate !== _) throw Error(_(190));
      }
      if (_.tag !== 3) throw Error(_(188));
      return _.stateNode.current === _ ? _ : _;
    }
    function _(_) {
      var _ = _.tag;
      if (_ === 5 || _ === 26 || _ === 27 || _ === 6) return _;
      for (_ = _.child; _ !== null;) {
        if (((_ = _(_)), _ !== null)) return _;
        _ = _.sibling;
      }
      return null;
    }
    var _ = Object.assign,
      _ = Symbol.for(`react.element`),
      _ = Symbol.for(`react.transitional.element`),
      _ = Symbol.for(`react.portal`),
      _ = Symbol.for(`react.fragment`),
      _ = Symbol.for(`react.strict_mode`),
      _ = Symbol.for(`react.profiler`),
      _ = Symbol.for(`react.consumer`),
      _ = Symbol.for(`react.context`),
      _ = Symbol.for(`react.forward_ref`),
      _ = Symbol.for(`react.suspense`),
      _ = Symbol.for(`react.suspense_list`),
      _ = Symbol.for(`react.memo`),
      _ = Symbol.for(`react.lazy`),
      _ = Symbol.for(`react.activity`),
      _ = Symbol.for(`react.memo_cache_sentinel`),
      _ = Symbol.iterator;
    function _(_) {
      return typeof _ != `object` || !_
        ? null
        : ((_ = (_ && _[_]) || _[`@@iterator`]),
          typeof _ == `function` ? _ : null);
    }
    var _ = Symbol.for(`react.client.reference`);
    function _(_) {
      if (_ == null) return null;
      if (typeof _ == `function`)
        return _.$$typeof === _ ? null : _.displayName || _.name || null;
      if (typeof _ == `string`) return _;
      switch (_) {
        case _:
          return `Fragment`;
        case _:
          return `Profiler`;
        case _:
          return `StrictMode`;
        case _:
          return `Suspense`;
        case _:
          return `SuspenseList`;
        case _:
          return `Activity`;
      }
      if (typeof _ == `object`)
        switch (_.$$typeof) {
          case _:
            return `Portal`;
          case _:
            return _.displayName || `Context`;
          case _:
            return (_._context.displayName || `Context`) + `.Consumer`;
          case _:
            var _ = _.render;
            return (
              (_ = _.displayName),
              (_ ||=
                ((_ = _.displayName || _.name || ``),
                _ === `` ? `ForwardRef` : `ForwardRef(` + _ + `)`)),
              _
            );
          case _:
            return (
              (_ = _.displayName || null), _ === null ? _(_.type) || `Memo` : _
            );
          case _:
            ((_ = _._payload), (_ = _._init));
            try {
              return _(_(_));
            } catch {}
        }
      return null;
    }
    var _ = Array.isArray,
      _ = _.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      _ = _.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      _ = {
        pending: !1,
        data: null,
        method: null,
        action: null,
      },
      _ = [],
      _ = -1;
    function _(_) {
      return {
        current: _,
      };
    }
    function _(_) {
      0 > _ || ((_.current = _[_]), (_[_] = null), _--);
    }
    function _(_, _) {
      (_++, (_[_] = _.current), (_.current = _));
    }
    var _ = _(null),
      _ = _(null),
      _ = _(null),
      _ = _(null);
    function _(_, _) {
      switch ((_(_, _), _(_, _), _(_, null), _.nodeType)) {
        case 9:
        case 11:
          _ = (_ = _.documentElement) && (_ = _.namespaceURI) ? _(_) : 0;
          break;
        default:
          if (((_ = _.tagName), (_ = _.namespaceURI)))
            ((_ = _(_)), (_ = _(_, _)));
          else
            switch (_) {
              case `svg`:
                _ = 1;
                break;
              case `math`:
                _ = 2;
                break;
              default:
                _ = 0;
            }
      }
      (_(_), _(_, _));
    }
    function _() {
      (_(_), _(_), _(_));
    }
    function _(_) {
      _.memoizedState !== null && _(_, _);
      var _ = _.current,
        _ = _(_, _.type);
      _ !== _ && (_(_, _), _(_, _));
    }
    function _(_) {
      (_.current === _ && (_(_), _(_)),
        _.current === _ && (_(_), (_._currentValue = _)));
    }
    var _, _;
    function _(_) {
      if (_ === void 0)
        try {
          throw Error();
        } catch (_) {
          var _ = _.stack.trim().match(/\n( *(at )?)/);
          ((_ = (_ && _[1]) || ``),
            (_ =
              -1 <
              _.stack.indexOf(`
    at`)
                ? ` (<anonymous>)`
                : -1 < _.stack.indexOf(`@`)
                  ? `@unknown:0:0`
                  : ``));
        }
      return (
        `
` +
        _ +
        _ +
        _
      );
    }
    var _ = !1;
    function _(_, _) {
      if (!_ || _) return ``;
      _ = !0;
      var _ = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var _ = {
          DetermineComponentFrameRoot: function () {
            try {
              if (_) {
                var _ = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(_.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == `object` && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(_, []);
                  } catch (_) {
                    var _ = _;
                  }
                  Reflect.construct(_, [], _);
                } else {
                  try {
                    _.call();
                  } catch (_) {
                    _ = _;
                  }
                  _.call(_.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (_) {
                  _ = _;
                }
                (_ = _()) &&
                  typeof _.catch == `function` &&
                  _.catch(function () {});
              }
            } catch (_) {
              if (_ && _ && typeof _.stack == `string`)
                return [_.stack, _.stack];
            }
            return [null, null];
          },
        };
        _.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
        var _ = Object.getOwnPropertyDescriptor(
          _.DetermineComponentFrameRoot,
          `name`,
        );
        _ &&
          _.configurable &&
          Object.defineProperty(_.DetermineComponentFrameRoot, "name", {
            value: `DetermineComponentFrameRoot`,
          });
        var _ = _.DetermineComponentFrameRoot(),
          _ = _[0],
          _ = _[1];
        if (_ && _) {
          var _ = _.split(`
`),
            _ = _.split(`
`);
          for (
            _ = _ = 0;
            _ < _.length && !_[_].includes(`DetermineComponentFrameRoot`);
          )
            _++;
          for (; _ < _.length && !_[_].includes(`DetermineComponentFrameRoot`);)
            _++;
          if (_ === _.length || _ === _.length)
            for (
              _ = _.length - 1, _ = _.length - 1;
              1 <= _ && 0 <= _ && _[_] !== _[_];
            )
              _--;
          for (; 1 <= _ && 0 <= _; _--, _--)
            if (_[_] !== _[_]) {
              if (_ !== 1 || _ !== 1)
                do
                  if ((_--, _--, 0 > _ || _[_] !== _[_])) {
                    var _ =
                      `
` + _[_].replace(` at new `, ` at `);
                    return (
                      _.displayName &&
                        _.includes(`<anonymous>`) &&
                        (_ = _.replace(`<anonymous>`, _.displayName)),
                      _
                    );
                  }
                while (1 <= _ && 0 <= _);
              break;
            }
        }
      } finally {
        ((_ = !1), (Error.prepareStackTrace = _));
      }
      return (_ = _ ? _.displayName || _.name : ``) ? _(_) : ``;
    }
    function _(_, _) {
      switch (_.tag) {
        case 26:
        case 27:
        case 5:
          return _(_.type);
        case 16:
          return _(`Lazy`);
        case 13:
          return _.child !== _ && _ !== null
            ? _(`Suspense Fallback`)
            : _(`Suspense`);
        case 19:
          return _(`SuspenseList`);
        case 0:
        case 15:
          return _(_.type, !1);
        case 11:
          return _(_.type.render, !1);
        case 1:
          return _(_.type, !0);
        case 31:
          return _(`Activity`);
        default:
          return ``;
      }
    }
    function _(_) {
      try {
        var _ = ``,
          _ = null;
        do ((_ += _(_, _)), (_ = _), (_ = _.return));
        while (_);
        return _;
      } catch (_) {
        return (
          `
Error generating stack: ` +
          _.message +
          `
` +
          _.stack
        );
      }
    }
    var _ = Object.prototype.hasOwnProperty,
      _ = _.unstable_scheduleCallback,
      _ = _.unstable_cancelCallback,
      _ = _.unstable_shouldYield,
      _ = _.unstable_requestPaint,
      _ = _.unstable_now,
      _ = _.unstable_getCurrentPriorityLevel,
      _ = _.unstable_ImmediatePriority,
      _ = _.unstable_UserBlockingPriority,
      _ = _.unstable_NormalPriority,
      _ = _.unstable_LowPriority,
      _ = _.unstable_IdlePriority,
      _ = _.log,
      _ = _.unstable_setDisableYieldValue,
      _ = null,
      _ = null;
    function _(_) {
      if (
        (typeof _ == `function` && _(_),
        _ && typeof _.setStrictMode == `function`)
      )
        try {
          _.setStrictMode(_, _);
        } catch {}
    }
    var _ = Math.clz32 ? Math.clz32 : _,
      _ = Math.log,
      _ = Math.LN2;
    function _(_) {
      return ((_ >>>= 0), _ === 0 ? 32 : (31 - ((_(_) / _) | 0)) | 0);
    }
    var _ = 256,
      _ = 262144,
      _ = 4194304;
    function _(_) {
      var _ = _ & 42;
      if (_ !== 0) return _;
      switch (_ & -_) {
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
          return _ & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return _ & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return _ & 62914560;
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
          return _;
      }
    }
    function _(_, _, _) {
      var _ = _.pendingLanes;
      if (_ === 0) return 0;
      var _ = 0,
        _ = _.suspendedLanes,
        _ = _.pingedLanes;
      _ = _.warmLanes;
      var _ = _ & 134217727;
      return (
        _ === 0
          ? ((_ = _ & ~_),
            _ === 0
              ? _ === 0
                ? _ || ((_ = _ & ~_), _ !== 0 && (_ = _(_)))
                : (_ = _(_))
              : (_ = _(_)))
          : ((_ = _ & ~_),
            _ === 0
              ? ((_ &= _),
                _ === 0
                  ? _ || ((_ = _ & ~_), _ !== 0 && (_ = _(_)))
                  : (_ = _(_)))
              : (_ = _(_))),
        _ === 0
          ? 0
          : _ !== 0 &&
              _ !== _ &&
              (_ & _) === 0 &&
              ((_ = _ & -_), (_ = _ & -_), _ >= _ || (_ === 32 && _ & 4194048))
            ? _
            : _
      );
    }
    function _(_, _) {
      return (_.pendingLanes & ~(_.suspendedLanes & ~_.pingedLanes) & _) === 0;
    }
    function _(_, _) {
      switch (_) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return _ + 250;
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
          return _ + 5e3;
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
    function _() {
      var _ = _;
      return ((_ <<= 1), !(_ & 62914560) && (_ = 4194304), _);
    }
    function _(_) {
      for (var _ = [], _ = 0; 31 > _; _++) _.push(_);
      return _;
    }
    function _(_, _) {
      ((_.pendingLanes |= _),
        _ !== 268435456 &&
          ((_.suspendedLanes = 0), (_.pingedLanes = 0), (_.warmLanes = 0)));
    }
    function _(_, _, _, _, _, _) {
      var _ = _.pendingLanes;
      ((_.pendingLanes = _),
        (_.suspendedLanes = 0),
        (_.pingedLanes = 0),
        (_.warmLanes = 0),
        (_.expiredLanes &= _),
        (_.entangledLanes &= _),
        (_.errorRecoveryDisabledLanes &= _),
        (_.shellSuspendCounter = 0));
      var _ = _.entanglements,
        _ = _.expirationTimes,
        _ = _.hiddenUpdates;
      for (_ = _ & ~_; 0 < _;) {
        var _ = 31 - _(_),
          _ = 1 << _;
        ((_[_] = 0), (_[_] = -1));
        var _ = _[_];
        if (_ !== null)
          for (_[_] = null, _ = 0; _ < _.length; _++) {
            var _ = _[_];
            _ !== null && (_.lane &= -536870913);
          }
        _ &= ~_;
      }
      (_ !== 0 && _(_, _, 0),
        _ !== 0 &&
          _ === 0 &&
          _.tag !== 0 &&
          (_.suspendedLanes |= _ & ~(_ & ~_)));
    }
    function _(_, _, _) {
      ((_.pendingLanes |= _), (_.suspendedLanes &= ~_));
      var _ = 31 - _(_);
      ((_.entangledLanes |= _),
        (_.entanglements[_] = _.entanglements[_] | 1073741824 | (_ & 261930)));
    }
    function _(_, _) {
      var _ = (_.entangledLanes |= _);
      for (_ = _.entanglements; _;) {
        var _ = 31 - _(_),
          _ = 1 << _;
        ((_ & _) | (_[_] & _) && (_[_] |= _), (_ &= ~_));
      }
    }
    function _(_, _) {
      var _ = _ & -_;
      return (
        (_ = _ & 42 ? 1 : _(_)), (_ & (_.suspendedLanes | _)) === 0 ? _ : 0
      );
    }
    function _(_) {
      switch (_) {
        case 2:
          _ = 1;
          break;
        case 8:
          _ = 4;
          break;
        case 32:
          _ = 16;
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
          _ = 128;
          break;
        case 268435456:
          _ = 134217728;
          break;
        default:
          _ = 0;
      }
      return _;
    }
    function _(_) {
      return (
        (_ &= -_), 2 < _ ? (8 < _ ? (_ & 134217727 ? 32 : 268435456) : 8) : 2
      );
    }
    function _() {
      var _ = _._;
      return _ === 0 ? ((_ = window.event), _ === void 0 ? 32 : _(_.type)) : _;
    }
    function _(_, _) {
      var _ = _._;
      try {
        return ((_._ = _), _());
      } finally {
        _._ = _;
      }
    }
    var _ = Math.random().toString(36).slice(2),
      _ = `__reactFiber$` + _,
      _ = `__reactProps$` + _,
      _ = `__reactContainer$` + _,
      _ = `__reactEvents$` + _,
      _ = `__reactListeners$` + _,
      _ = `__reactHandles$` + _,
      _ = `__reactResources$` + _,
      _ = `__reactMarker$` + _;
    function _(_) {
      (delete _[_], delete _[_], delete _[_], delete _[_], delete _[_]);
    }
    function _(_) {
      var _ = _[_];
      if (_) return _;
      for (var _ = _.parentNode; _;) {
        if ((_ = _[_] || _[_])) {
          if (
            ((_ = _.alternate),
            _.child !== null || (_ !== null && _.child !== null))
          )
            for (_ = _(_); _ !== null;) {
              if ((_ = _[_])) return _;
              _ = _(_);
            }
          return _;
        }
        ((_ = _), (_ = _.parentNode));
      }
      return null;
    }
    function _(_) {
      if ((_ = _[_] || _[_])) {
        var _ = _.tag;
        if (
          _ === 5 ||
          _ === 6 ||
          _ === 13 ||
          _ === 31 ||
          _ === 26 ||
          _ === 27 ||
          _ === 3
        )
          return _;
      }
      return null;
    }
    function _(_) {
      var _ = _.tag;
      if (_ === 5 || _ === 26 || _ === 27 || _ === 6) return _.stateNode;
      throw Error(_(33));
    }
    function _(_) {
      var _ = _[_];
      return (
        (_ ||= _[_] =
          {
            hoistableStyles: new Map(),
            hoistableScripts: new Map(),
          }),
        _
      );
    }
    function _(_) {
      _[_] = !0;
    }
    var _ = new Set(),
      _ = {};
    function _(_, _) {
      (_(_, _), _(_ + `Capture`, _));
    }
    function _(_, _) {
      for (_[_] = _, _ = 0; _ < _.length; _++) _.add(_[_]);
    }
    var _ = RegExp(
        `^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`,
      ),
      _ = {},
      _ = {};
    function _(_) {
      return _.call(_, _)
        ? !0
        : _.call(_, _)
          ? !1
          : _.test(_)
            ? (_[_] = !0)
            : ((_[_] = !0), !1);
    }
    function _(_, _, _) {
      if (_(_)) {
        if (_ === null) _.removeAttribute(_);
        else {
          switch (typeof _) {
            case `undefined`:
            case `function`:
            case `symbol`:
              _.removeAttribute(_);
              return;
            case `boolean`:
              var _ = _.toLowerCase().slice(0, 5);
              if (_ !== `data-` && _ !== `aria-`) {
                _.removeAttribute(_);
                return;
              }
          }
          _.setAttribute(_, `` + _);
        }
      }
    }
    function _(_, _, _) {
      if (_ === null) _.removeAttribute(_);
      else {
        switch (typeof _) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            _.removeAttribute(_);
            return;
        }
        _.setAttribute(_, `` + _);
      }
    }
    function _(_, _, _, _) {
      if (_ === null) _.removeAttribute(_);
      else {
        switch (typeof _) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            _.removeAttribute(_);
            return;
        }
        _.setAttributeNS(_, _, `` + _);
      }
    }
    function _(_) {
      switch (typeof _) {
        case `bigint`:
        case `boolean`:
        case `number`:
        case `string`:
        case `undefined`:
          return _;
        case `object`:
          return _;
        default:
          return ``;
      }
    }
    function _(_) {
      var _ = _.type;
      return (
        (_ = _.nodeName) &&
        _.toLowerCase() === `input` &&
        (_ === `checkbox` || _ === `radio`)
      );
    }
    function _(_, _, _) {
      var _ = Object.getOwnPropertyDescriptor(_.constructor.prototype, _);
      if (
        !_.hasOwnProperty(_) &&
        _ !== void 0 &&
        typeof _.get == `function` &&
        typeof _.set == `function`
      ) {
        var _ = _.get,
          _ = _.set;
        return (
          Object.defineProperty(_, _, {
            configurable: !0,
            get: function () {
              return _.call(this);
            },
            set: function (_) {
              ((_ = `` + _), _.call(this, _));
            },
          }),
          Object.defineProperty(_, _, {
            enumerable: _.enumerable,
          }),
          {
            getValue: function () {
              return _;
            },
            setValue: function (_) {
              _ = `` + _;
            },
            stopTracking: function () {
              ((_._valueTracker = null), delete _[_]);
            },
          }
        );
      }
    }
    function _(_) {
      if (!_._valueTracker) {
        var _ = _(_) ? `checked` : `value`;
        _._valueTracker = _(_, _, `` + _[_]);
      }
    }
    function _(_) {
      if (!_) return !1;
      var _ = _._valueTracker;
      if (!_) return !0;
      var _ = _.getValue(),
        _ = ``;
      return (
        _ && (_ = _(_) ? (_.checked ? `true` : `false`) : _.value),
        (_ = _),
        _ !== _ && (_.setValue(_), !0)
      );
    }
    function _(_) {
      if (((_ ||= typeof document < `u` ? document : void 0), _ === void 0))
        return null;
      try {
        return _.activeElement || _.body;
      } catch {
        return _.body;
      }
    }
    var _ = /[\n"\\]/g;
    function _(_) {
      return _.replace(_, function (_) {
        return `\\` + _.charCodeAt(0).toString(16) + ` `;
      });
    }
    function _(_, _, _, _, _, _, _, _) {
      ((_.name = ``),
        _ != null &&
        typeof _ != `function` &&
        typeof _ != `symbol` &&
        typeof _ != `boolean`
          ? (_.type = _)
          : _.removeAttribute(`type`),
        _ == null
          ? (_ !== `submit` && _ !== `reset`) || _.removeAttribute(`value`)
          : _ === `number`
            ? ((_ === 0 && _.value === ``) || _.value != _) &&
              (_.value = `` + _(_))
            : _.value !== `` + _(_) && (_.value = `` + _(_)),
        _ == null
          ? _ == null
            ? _ != null && _.removeAttribute(`value`)
            : _(_, _, _(_))
          : _(_, _, _(_)),
        _ == null && _ != null && (_.defaultChecked = !!_),
        _ != null &&
          (_.checked = _ && typeof _ != `function` && typeof _ != `symbol`),
        _ != null &&
        typeof _ != `function` &&
        typeof _ != `symbol` &&
        typeof _ != `boolean`
          ? (_.name = `` + _(_))
          : _.removeAttribute(`name`));
    }
    function _(_, _, _, _, _, _, _, _) {
      if (
        (_ != null &&
          typeof _ != `function` &&
          typeof _ != `symbol` &&
          typeof _ != `boolean` &&
          (_.type = _),
        _ != null || _ != null)
      ) {
        if (!((_ !== `submit` && _ !== `reset`) || _ != null)) {
          _(_);
          return;
        }
        ((_ = _ == null ? `` : `` + _(_)),
          (_ = _ == null ? _ : `` + _(_)),
          _ || _ === _.value || (_.value = _),
          (_.defaultValue = _));
      }
      ((_ ??= _),
        (_ = typeof _ != `function` && typeof _ != `symbol` && !!_),
        (_.checked = _ ? _.checked : !!_),
        (_.defaultChecked = !!_),
        _ != null &&
          typeof _ != `function` &&
          typeof _ != `symbol` &&
          typeof _ != `boolean` &&
          (_.name = _),
        _(_));
    }
    function _(_, _, _) {
      (_ === `number` && _(_.ownerDocument) === _) ||
        _.defaultValue === `` + _ ||
        (_.defaultValue = `` + _);
    }
    function _(_, _, _, _) {
      if (((_ = _.options), _)) {
        _ = {};
        for (var _ = 0; _ < _.length; _++) _[`$` + _[_]] = !0;
        for (_ = 0; _ < _.length; _++)
          ((_ = _.hasOwnProperty(`$` + _[_].value)),
            _[_].selected !== _ && (_[_].selected = _),
            _ && _ && (_[_].defaultSelected = !0));
      } else {
        for (_ = `` + _(_), _ = null, _ = 0; _ < _.length; _++) {
          if (_[_].value === _) {
            ((_[_].selected = !0), _ && (_[_].defaultSelected = !0));
            return;
          }
          _ !== null || _[_].disabled || (_ = _[_]);
        }
        _ !== null && (_.selected = !0);
      }
    }
    function _(_, _, _) {
      _ != null && ((_ = `` + _(_)), _ !== _.value && (_.value = _), _ == null)
        ? _.defaultValue !== _ && (_.defaultValue = _)
        : (_.defaultValue = _ == null ? `` : `` + _(_));
    }
    function _(_, _, _, _) {
      if (_ == null) {
        if (_ != null) {
          if (_ != null) throw Error(_(92));
          if (_(_)) {
            if (1 < _.length) throw Error(_(93));
            _ = _[0];
          }
          _ = _;
        }
        ((_ ??= ``), (_ = _));
      }
      ((_ = _(_)),
        (_.defaultValue = _),
        (_ = _.textContent),
        _ === _ && _ !== `` && _ !== null && (_.value = _),
        _(_));
    }
    function _(_, _) {
      if (_) {
        var _ = _.firstChild;
        if (_ && _ === _.lastChild && _.nodeType === 3) {
          _.nodeValue = _;
          return;
        }
      }
      _.textContent = _;
    }
    var _ = new Set(
      `animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(
        ` `,
      ),
    );
    function _(_, _, _) {
      var _ = _.indexOf(`--`) === 0;
      _ == null || typeof _ == `boolean` || _ === ``
        ? _
          ? _.setProperty(_, ``)
          : _ === `float`
            ? (_.cssFloat = ``)
            : (_[_] = ``)
        : _
          ? _.setProperty(_, _)
          : typeof _ != `number` || _ === 0 || _.has(_)
            ? _ === `float`
              ? (_.cssFloat = _)
              : (_[_] = (`` + _).trim())
            : (_[_] = _ + `px`);
    }
    function _(_, _, _) {
      if (_ != null && typeof _ != `object`) throw Error(_(62));
      if (((_ = _.style), _ != null)) {
        for (var _ in _)
          !_.hasOwnProperty(_) ||
            (_ != null && _.hasOwnProperty(_)) ||
            (_.indexOf(`--`) === 0
              ? _.setProperty(_, ``)
              : _ === `float`
                ? (_.cssFloat = ``)
                : (_[_] = ``));
        for (var _ in _)
          ((_ = _[_]), _.hasOwnProperty(_) && _[_] !== _ && _(_, _, _));
      } else for (var _ in _) _.hasOwnProperty(_) && _(_, _, _[_]);
    }
    function _(_) {
      if (_.indexOf(`-`) === -1) return !1;
      switch (_) {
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
    var _ = new Map([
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
      _ =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function _(_) {
      return _.test(`` + _)
        ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`
        : _;
    }
    function _() {}
    var _ = null;
    function _(_) {
      return (
        (_ = _.target || _.srcElement || window),
        _.correspondingUseElement && (_ = _.correspondingUseElement),
        _.nodeType === 3 ? _.parentNode : _
      );
    }
    var _ = null,
      _ = null;
    function _(_) {
      var _ = _(_);
      if (_ && (_ = _.stateNode)) {
        var _ = _[_] || null;
        _: switch (((_ = _.stateNode), _.type)) {
          case `input`:
            if (
              (_(
                _,
                _.value,
                _.defaultValue,
                _.defaultValue,
                _.checked,
                _.defaultChecked,
                _.type,
                _.name,
              ),
              (_ = _.name),
              _.type === `radio` && _ != null)
            ) {
              for (_ = _; _.parentNode;) _ = _.parentNode;
              for (
                _ = _.querySelectorAll(
                  `input[name="` + _(`` + _) + `"][type="radio"]`,
                ),
                  _ = 0;
                _ < _.length;
                _++
              ) {
                var _ = _[_];
                if (_ !== _ && _.form === _.form) {
                  var _ = _[_] || null;
                  if (!_) throw Error(_(90));
                  _(
                    _,
                    _.value,
                    _.defaultValue,
                    _.defaultValue,
                    _.checked,
                    _.defaultChecked,
                    _.type,
                    _.name,
                  );
                }
              }
              for (_ = 0; _ < _.length; _++)
                ((_ = _[_]), _.form === _.form && _(_));
            }
            break _;
          case `textarea`:
            _(_, _.value, _.defaultValue);
            break _;
          case `select`:
            ((_ = _.value), _ != null && _(_, !!_.multiple, _, !1));
        }
      }
    }
    var _ = !1;
    function _(_, _, _) {
      if (_) return _(_, _);
      _ = !0;
      try {
        return _(_);
      } finally {
        if (
          ((_ = !1),
          (_ !== null || _ !== null) &&
            (_(), _ && ((_ = _), (_ = _), (_ = _ = null), _(_), _)))
        )
          for (_ = 0; _ < _.length; _++) _(_[_]);
      }
    }
    function _(_, _) {
      var _ = _.stateNode;
      if (_ === null) return null;
      var _ = _[_] || null;
      if (_ === null) return null;
      _ = _[_];
      _: switch (_) {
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
          ((_ = !_.disabled) ||
            ((_ = _.type),
            (_ =
              _ !== `button` &&
              _ !== `input` &&
              _ !== `select` &&
              _ !== `textarea`)),
            (_ = !_));
          break _;
        default:
          _ = !1;
      }
      if (_) return null;
      if (_ && typeof _ != `function`) throw Error(_(231, _, typeof _));
      return _;
    }
    var _ =
        typeof window < `u` &&
        window.document !== void 0 &&
        window.document.createElement !== void 0,
      _ = !1;
    if (_)
      try {
        var _ = {};
        (Object.defineProperty(_, "passive", {
          get: function () {
            _ = !0;
          },
        }),
          window.addEventListener(`test`, _, _),
          window.removeEventListener(`test`, _, _));
      } catch {
        _ = !1;
      }
    var _ = null,
      _ = null,
      _ = null;
    function _() {
      if (_) return _;
      var _,
        _ = _,
        _ = _.length,
        _,
        _ = `value` in _ ? _.value : _.textContent,
        _ = _.length;
      for (_ = 0; _ < _ && _[_] === _[_]; _++);
      var _ = _ - _;
      for (_ = 1; _ <= _ && _[_ - _] === _[_ - _]; _++);
      return (_ = _.slice(_, 1 < _ ? 1 - _ : void 0));
    }
    function _(_) {
      var _ = _.keyCode;
      return (
        `charCode` in _
          ? ((_ = _.charCode), _ === 0 && _ === 13 && (_ = 13))
          : (_ = _),
        _ === 10 && (_ = 13),
        32 <= _ || _ === 13 ? _ : 0
      );
    }
    function _() {
      return !0;
    }
    function _() {
      return !1;
    }
    function _(_) {
      function _(_, _, _, _, _) {
        for (var _ in ((this._reactName = _),
        (this._targetInst = _),
        (this.type = _),
        (this.nativeEvent = _),
        (this.target = _),
        (this.currentTarget = null),
        _))
          _.hasOwnProperty(_) && ((_ = _[_]), (this[_] = _ ? _(_) : _[_]));
        return (
          (this.isDefaultPrevented = (
            _.defaultPrevented == null
              ? !1 === _.returnValue
              : _.defaultPrevented
          )
            ? _
            : _),
          (this.isPropagationStopped = _),
          this
        );
      }
      return (
        _(_.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var _ = this.nativeEvent;
            _ &&
              (_.preventDefault
                ? _.preventDefault()
                : typeof _.returnValue != `unknown` && (_.returnValue = !1),
              (this.isDefaultPrevented = _));
          },
          stopPropagation: function () {
            var _ = this.nativeEvent;
            _ &&
              (_.stopPropagation
                ? _.stopPropagation()
                : typeof _.cancelBubble != `unknown` && (_.cancelBubble = !0),
              (this.isPropagationStopped = _));
          },
          persist: function () {},
          isPersistent: _,
        }),
        _
      );
    }
    var _ = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (_) {
          return _.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      _ = _(_),
      _ = _({}, _, {
        view: 0,
        detail: 0,
      }),
      _ = _(_),
      _,
      _,
      _,
      _ = _({}, _, {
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
        getModifierState: _,
        button: 0,
        buttons: 0,
        relatedTarget: function (_) {
          return _.relatedTarget === void 0
            ? _.fromElement === _.srcElement
              ? _.toElement
              : _.fromElement
            : _.relatedTarget;
        },
        movementX: function (_) {
          return `movementX` in _
            ? _.movementX
            : (_ !== _ &&
                (_ && _.type === `mousemove`
                  ? ((_ = _.screenX - _.screenX), (_ = _.screenY - _.screenY))
                  : (_ = _ = 0),
                (_ = _)),
              _);
        },
        movementY: function (_) {
          return `movementY` in _ ? _.movementY : _;
        },
      }),
      _ = _(_),
      _ = _(
        _({}, _, {
          dataTransfer: 0,
        }),
      ),
      _ = _(
        _({}, _, {
          relatedTarget: 0,
        }),
      ),
      _ = _(
        _({}, _, {
          animationName: 0,
          elapsedTime: 0,
          pseudoElement: 0,
        }),
      ),
      _ = _(
        _({}, _, {
          clipboardData: function (_) {
            return `clipboardData` in _
              ? _.clipboardData
              : window.clipboardData;
          },
        }),
      ),
      _ = _(
        _({}, _, {
          data: 0,
        }),
      ),
      _ = {
        Esc: `Escape`,
        Spacebar: ` `,
        Left: `ArrowLeft`,
        _: `ArrowUp`,
        Right: `ArrowRight`,
        Down: `ArrowDown`,
        Del: `Delete`,
        Win: `OS`,
        Menu: `ContextMenu`,
        Apps: `ContextMenu`,
        Scroll: `ScrollLock`,
        MozPrintableKey: `Unidentified`,
      },
      _ = {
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
      _ = {
        Alt: `altKey`,
        Control: `ctrlKey`,
        Meta: `metaKey`,
        Shift: `shiftKey`,
      };
    function _(_) {
      var _ = this.nativeEvent;
      return _.getModifierState
        ? _.getModifierState(_)
        : (_ = _[_])
          ? !!_[_]
          : !1;
    }
    function _() {
      return _;
    }
    var _ = _(
        _({}, _, {
          key: function (_) {
            if (_.key) {
              var _ = _[_.key] || _.key;
              if (_ !== `Unidentified`) return _;
            }
            return _.type === `keypress`
              ? ((_ = _(_)), _ === 13 ? `Enter` : String.fromCharCode(_))
              : _.type === `keydown` || _.type === `keyup`
                ? _[_.keyCode] || `Unidentified`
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
          getModifierState: _,
          charCode: function (_) {
            return _.type === `keypress` ? _(_) : 0;
          },
          keyCode: function (_) {
            return _.type === `keydown` || _.type === `keyup` ? _.keyCode : 0;
          },
          which: function (_) {
            return _.type === `keypress`
              ? _(_)
              : _.type === `keydown` || _.type === `keyup`
                ? _.keyCode
                : 0;
          },
        }),
      ),
      _ = _(
        _({}, _, {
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
      _ = _(
        _({}, _, {
          touches: 0,
          targetTouches: 0,
          changedTouches: 0,
          altKey: 0,
          metaKey: 0,
          ctrlKey: 0,
          shiftKey: 0,
          getModifierState: _,
        }),
      ),
      _ = _(
        _({}, _, {
          propertyName: 0,
          elapsedTime: 0,
          pseudoElement: 0,
        }),
      ),
      _ = _(
        _({}, _, {
          deltaX: function (_) {
            return `deltaX` in _
              ? _.deltaX
              : `wheelDeltaX` in _
                ? -_.wheelDeltaX
                : 0;
          },
          deltaY: function (_) {
            return `deltaY` in _
              ? _.deltaY
              : `wheelDeltaY` in _
                ? -_.wheelDeltaY
                : `wheelDelta` in _
                  ? -_.wheelDelta
                  : 0;
          },
          deltaZ: 0,
          deltaMode: 0,
        }),
      ),
      _ = _(
        _({}, _, {
          newState: 0,
          oldState: 0,
        }),
      ),
      _ = [9, 13, 27, 32],
      _ = _ && `CompositionEvent` in window,
      _ = null;
    _ && `documentMode` in document && (_ = document.documentMode);
    var _ = _ && `TextEvent` in window && !_,
      _ = _ && (!_ || (_ && 8 < _ && 11 >= _)),
      _ = ` `,
      _ = !1;
    function _(_, _) {
      switch (_) {
        case `keyup`:
          return _.indexOf(_.keyCode) !== -1;
        case `keydown`:
          return _.keyCode !== 229;
        case `keypress`:
        case `mousedown`:
        case `focusout`:
          return !0;
        default:
          return !1;
      }
    }
    function _(_) {
      return (
        (_ = _.detail), typeof _ == `object` && `data` in _ ? _.data : null
      );
    }
    var _ = !1;
    function _(_, _) {
      switch (_) {
        case `compositionend`:
          return _(_);
        case `keypress`:
          return _.which === 32 ? ((_ = !0), _) : null;
        case `textInput`:
          return ((_ = _.data), _ === _ && _ ? null : _);
        default:
          return null;
      }
    }
    function _(_, _) {
      if (_)
        return _ === `compositionend` || (!_ && _(_, _))
          ? ((_ = _()), (_ = _ = _ = null), (_ = !1), _)
          : null;
      switch (_) {
        case `paste`:
          return null;
        case `keypress`:
          if (
            !(_.ctrlKey || _.altKey || _.metaKey) ||
            (_.ctrlKey && _.altKey)
          ) {
            if (_.char && 1 < _.char.length) return _.char;
            if (_.which) return String.fromCharCode(_.which);
          }
          return null;
        case `compositionend`:
          return _ && _.locale !== `ko` ? null : _.data;
        default:
          return null;
      }
    }
    var _ = {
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
    function _(_) {
      var _ = _ && _.nodeName && _.nodeName.toLowerCase();
      return _ === `input` ? !!_[_.type] : _ === `textarea`;
    }
    function _(_, _, _, _) {
      (_ ? (_ ? _.push(_) : (_ = [_])) : (_ = _),
        (_ = _(_, `onChange`)),
        0 < _.length &&
          ((_ = new _(`onChange`, `change`, null, _, _)),
          _.push({
            event: _,
            listeners: _,
          })));
    }
    var _ = null,
      _ = null;
    function _(_) {
      _(_, 0);
    }
    function _(_) {
      if (_(_(_))) return _;
    }
    function _(_, _) {
      if (_ === `change`) return _;
    }
    var _ = !1;
    if (_) {
      var _;
      if (_) {
        var _ = `oninput` in document;
        if (!_) {
          var _ = document.createElement(`div`);
          (_.setAttribute(`oninput`, `return;`),
            (_ = typeof _.oninput == `function`));
        }
        _ = _;
      } else _ = !1;
      _ = _ && (!document.documentMode || 9 < document.documentMode);
    }
    function _() {
      _ && (_.detachEvent(`onpropertychange`, _), (_ = _ = null));
    }
    function _(_) {
      if (_.propertyName === `value` && _(_)) {
        var _ = [];
        (_(_, _, _, _(_)), _(_, _));
      }
    }
    function _(_, _, _) {
      _ === `focusin`
        ? (_(), (_ = _), (_ = _), _.attachEvent(`onpropertychange`, _))
        : _ === `focusout` && _();
    }
    function _(_) {
      if (_ === `selectionchange` || _ === `keyup` || _ === `keydown`)
        return _(_);
    }
    function _(_, _) {
      if (_ === `click`) return _(_);
    }
    function _(_, _) {
      if (_ === `input` || _ === `change`) return _(_);
    }
    function _(_, _) {
      return (_ === _ && (_ !== 0 || 1 / _ == 1 / _)) || (_ !== _ && _ !== _);
    }
    var _ = typeof Object._ == `function` ? Object._ : _;
    function _(_, _) {
      if (_(_, _)) return !0;
      if (typeof _ != `object` || !_ || typeof _ != `object` || !_) return !1;
      var _ = Object.keys(_),
        _ = Object.keys(_);
      if (_.length !== _.length) return !1;
      for (_ = 0; _ < _.length; _++) {
        var _ = _[_];
        if (!_.call(_, _) || !_(_[_], _[_])) return !1;
      }
      return !0;
    }
    function _(_) {
      for (; _ && _.firstChild;) _ = _.firstChild;
      return _;
    }
    function _(_, _) {
      var _ = _(_);
      _ = 0;
      for (var _; _;) {
        if (_.nodeType === 3) {
          if (((_ = _ + _.textContent.length), _ <= _ && _ >= _))
            return {
              node: _,
              offset: _ - _,
            };
          _ = _;
        }
        _: {
          for (; _;) {
            if (_.nextSibling) {
              _ = _.nextSibling;
              break _;
            }
            _ = _.parentNode;
          }
          _ = void 0;
        }
        _ = _(_);
      }
    }
    function _(_, _) {
      return _ && _
        ? _ === _
          ? !0
          : _ && _.nodeType === 3
            ? !1
            : _ && _.nodeType === 3
              ? _(_, _.parentNode)
              : `contains` in _
                ? _.contains(_)
                : _.compareDocumentPosition
                  ? !!(_.compareDocumentPosition(_) & 16)
                  : !1
        : !1;
    }
    function _(_) {
      _ =
        _ != null &&
        _.ownerDocument != null &&
        _.ownerDocument.defaultView != null
          ? _.ownerDocument.defaultView
          : window;
      for (var _ = _(_.document); _ instanceof _.HTMLIFrameElement;) {
        try {
          var _ = typeof _.contentWindow.location.href == `string`;
        } catch {
          _ = !1;
        }
        if (_) _ = _.contentWindow;
        else break;
        _ = _(_.document);
      }
      return _;
    }
    function _(_) {
      var _ = _ && _.nodeName && _.nodeName.toLowerCase();
      return (
        _ &&
        ((_ === `input` &&
          (_.type === `text` ||
            _.type === `search` ||
            _.type === `tel` ||
            _.type === `url` ||
            _.type === `password`)) ||
          _ === `textarea` ||
          _.contentEditable === `true`)
      );
    }
    var _ = _ && `documentMode` in document && 11 >= document.documentMode,
      _ = null,
      _ = null,
      _ = null,
      _ = !1;
    function _(_, _, _) {
      var _ =
        _.window === _ ? _.document : _.nodeType === 9 ? _ : _.ownerDocument;
      _ ||
        _ == null ||
        _ !== _(_) ||
        ((_ = _),
        `selectionStart` in _ && _(_)
          ? (_ = {
              start: _.selectionStart,
              end: _.selectionEnd,
            })
          : ((_ = (
              (_.ownerDocument && _.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (_ = {
              anchorNode: _.anchorNode,
              anchorOffset: _.anchorOffset,
              focusNode: _.focusNode,
              focusOffset: _.focusOffset,
            })),
        (_ && _(_, _)) ||
          ((_ = _),
          (_ = _(_, `onSelect`)),
          0 < _.length &&
            ((_ = new _(`onSelect`, `select`, null, _, _)),
            _.push({
              event: _,
              listeners: _,
            }),
            (_.target = _))));
    }
    function _(_, _) {
      var _ = {};
      return (
        (_[_.toLowerCase()] = _.toLowerCase()),
        (_[`Webkit` + _] = `webkit` + _),
        (_[`Moz` + _] = `moz` + _),
        _
      );
    }
    var _ = {
        animationend: _(`Animation`, `AnimationEnd`),
        animationiteration: _(`Animation`, `AnimationIteration`),
        animationstart: _(`Animation`, `AnimationStart`),
        transitionrun: _(`Transition`, `TransitionRun`),
        transitionstart: _(`Transition`, `TransitionStart`),
        transitioncancel: _(`Transition`, `TransitionCancel`),
        transitionend: _(`Transition`, `TransitionEnd`),
      },
      _ = {},
      _ = {};
    _ &&
      ((_ = document.createElement(`div`).style),
      `AnimationEvent` in window ||
        (delete _.animationend.animation,
        delete _.animationiteration.animation,
        delete _.animationstart.animation),
      `TransitionEvent` in window || delete _.transitionend.transition);
    function _(_) {
      if (_[_]) return _[_];
      if (!_[_]) return _;
      var _ = _[_],
        _;
      for (_ in _) if (_.hasOwnProperty(_) && _ in _) return (_[_] = _[_]);
      return _;
    }
    var _ = _(`animationend`),
      _ = _(`animationiteration`),
      _ = _(`animationstart`),
      _ = _(`transitionrun`),
      _ = _(`transitionstart`),
      _ = _(`transitioncancel`),
      _ = _(`transitionend`),
      _ = new Map(),
      _ =
        `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(
          ` `,
        );
    _.push(`scrollEnd`);
    function _(_, _) {
      (_.set(_, _), _(_, [_]));
    }
    var _ =
        typeof reportError == `function`
          ? reportError
          : function (_) {
              if (
                typeof window == `object` &&
                typeof window.ErrorEvent == `function`
              ) {
                var _ = new window.ErrorEvent(`error`, {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof _ == `object` && _ && typeof _.message == `string`
                      ? String(_.message)
                      : String(_),
                  error: _,
                });
                if (!window.dispatchEvent(_)) return;
              } else if (
                typeof process == `object` &&
                typeof process.emit == `function`
              ) {
                process.emit(`uncaughtException`, _);
                return;
              }
              console.error(_);
            },
      _ = [],
      _ = 0,
      _ = 0;
    function _() {
      for (var _ = _, _ = (_ = _ = 0); _ < _;) {
        var _ = _[_];
        _[_++] = null;
        var _ = _[_];
        _[_++] = null;
        var _ = _[_];
        _[_++] = null;
        var _ = _[_];
        if (((_[_++] = null), _ !== null && _ !== null)) {
          var _ = _.pending;
          (_ === null ? (_.next = _) : ((_.next = _.next), (_.next = _)),
            (_.pending = _));
        }
        _ !== 0 && _(_, _, _);
      }
    }
    function _(_, _, _, _) {
      ((_[_++] = _),
        (_[_++] = _),
        (_[_++] = _),
        (_[_++] = _),
        (_ |= _),
        (_.lanes |= _),
        (_ = _.alternate),
        _ !== null && (_.lanes |= _));
    }
    function _(_, _, _, _) {
      return (_(_, _, _, _), _(_));
    }
    function _(_, _) {
      return (_(_, null, null, _), _(_));
    }
    function _(_, _, _) {
      _.lanes |= _;
      var _ = _.alternate;
      _ !== null && (_.lanes |= _);
      for (var _ = !1, _ = _.return; _ !== null;)
        ((_.childLanes |= _),
          (_ = _.alternate),
          _ !== null && (_.childLanes |= _),
          _.tag === 22 &&
            ((_ = _.stateNode), _ === null || _._visibility & 1 || (_ = !0)),
          (_ = _),
          (_ = _.return));
      return _.tag === 3
        ? ((_ = _.stateNode),
          _ &&
            _ !== null &&
            ((_ = 31 - _(_)),
            (_ = _.hiddenUpdates),
            (_ = _[_]),
            _ === null ? (_[_] = [_]) : _.push(_),
            (_.lane = _ | 536870912)),
          _)
        : null;
    }
    function _(_) {
      if (50 < _) throw ((_ = 0), (_ = null), Error(_(185)));
      for (var _ = _.return; _ !== null;) ((_ = _), (_ = _.return));
      return _.tag === 3 ? _.stateNode : null;
    }
    var _ = {};
    function _(_, _, _, _) {
      ((this.tag = _),
        (this.key = _),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = _),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = _),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function _(_, _, _, _) {
      return new _(_, _, _, _);
    }
    function _(_) {
      return ((_ = _.prototype), !(!_ || !_.isReactComponent));
    }
    function _(_, _) {
      var _ = _.alternate;
      return (
        _ === null
          ? ((_ = _(_.tag, _, _.key, _.mode)),
            (_.elementType = _.elementType),
            (_.type = _.type),
            (_.stateNode = _.stateNode),
            (_.alternate = _),
            (_.alternate = _))
          : ((_.pendingProps = _),
            (_.type = _.type),
            (_.flags = 0),
            (_.subtreeFlags = 0),
            (_.deletions = null)),
        (_.flags = _.flags & 65011712),
        (_.childLanes = _.childLanes),
        (_.lanes = _.lanes),
        (_.child = _.child),
        (_.memoizedProps = _.memoizedProps),
        (_.memoizedState = _.memoizedState),
        (_.updateQueue = _.updateQueue),
        (_ = _.dependencies),
        (_.dependencies =
          _ === null
            ? null
            : {
                lanes: _.lanes,
                firstContext: _.firstContext,
              }),
        (_.sibling = _.sibling),
        (_.index = _.index),
        (_.ref = _.ref),
        (_.refCleanup = _.refCleanup),
        _
      );
    }
    function _(_, _) {
      _.flags &= 65011714;
      var _ = _.alternate;
      return (
        _ === null
          ? ((_.childLanes = 0),
            (_.lanes = _),
            (_.child = null),
            (_.subtreeFlags = 0),
            (_.memoizedProps = null),
            (_.memoizedState = null),
            (_.updateQueue = null),
            (_.dependencies = null),
            (_.stateNode = null))
          : ((_.childLanes = _.childLanes),
            (_.lanes = _.lanes),
            (_.child = _.child),
            (_.subtreeFlags = 0),
            (_.deletions = null),
            (_.memoizedProps = _.memoizedProps),
            (_.memoizedState = _.memoizedState),
            (_.updateQueue = _.updateQueue),
            (_.type = _.type),
            (_ = _.dependencies),
            (_.dependencies =
              _ === null
                ? null
                : {
                    lanes: _.lanes,
                    firstContext: _.firstContext,
                  })),
        _
      );
    }
    function _(_, _, _, _, _, _) {
      var _ = 0;
      if (((_ = _), typeof _ == `function`)) _(_) && (_ = 1);
      else if (typeof _ == `string`)
        _ = _(_, _, _.current)
          ? 26
          : _ === `html` || _ === `head` || _ === `body`
            ? 27
            : 5;
      else
        _: switch (_) {
          case _:
            return (
              (_ = _(31, _, _, _)), (_.elementType = _), (_.lanes = _), _
            );
          case _:
            return _(_.children, _, _, _);
          case _:
            ((_ = 8), (_ |= 24));
            break;
          case _:
            return (
              (_ = _(12, _, _, _ | 2)), (_.elementType = _), (_.lanes = _), _
            );
          case _:
            return (
              (_ = _(13, _, _, _)), (_.elementType = _), (_.lanes = _), _
            );
          case _:
            return (
              (_ = _(19, _, _, _)), (_.elementType = _), (_.lanes = _), _
            );
          default:
            if (typeof _ == `object` && _)
              switch (_.$$typeof) {
                case _:
                  _ = 10;
                  break _;
                case _:
                  _ = 9;
                  break _;
                case _:
                  _ = 11;
                  break _;
                case _:
                  _ = 14;
                  break _;
                case _:
                  ((_ = 16), (_ = null));
                  break _;
              }
            ((_ = 29),
              (_ = Error(_(130, _ === null ? `null` : typeof _, ``))),
              (_ = null));
        }
      return (
        (_ = _(_, _, _, _)), (_.elementType = _), (_.type = _), (_.lanes = _), _
      );
    }
    function _(_, _, _, _) {
      return ((_ = _(7, _, _, _)), (_.lanes = _), _);
    }
    function _(_, _, _) {
      return ((_ = _(6, _, null, _)), (_.lanes = _), _);
    }
    function _(_) {
      var _ = _(18, null, null, 0);
      return ((_.stateNode = _), _);
    }
    function _(_, _, _) {
      return (
        (_ = _(4, _.children === null ? [] : _.children, _.key, _)),
        (_.lanes = _),
        (_.stateNode = {
          containerInfo: _.containerInfo,
          pendingChildren: null,
          implementation: _.implementation,
        }),
        _
      );
    }
    var _ = new WeakMap();
    function _(_, _) {
      if (typeof _ == `object` && _) {
        var _ = _.get(_);
        return _ === void 0
          ? ((_ = {
              value: _,
              source: _,
              stack: _(_),
            }),
            _.set(_, _),
            _)
          : _;
      }
      return {
        value: _,
        source: _,
        stack: _(_),
      };
    }
    var _ = [],
      _ = 0,
      _ = null,
      _ = 0,
      _ = [],
      _ = 0,
      _ = null,
      _ = 1,
      _ = ``;
    function _(_, _) {
      ((_[_++] = _), (_[_++] = _), (_ = _), (_ = _));
    }
    function _(_, _, _) {
      ((_[_++] = _), (_[_++] = _), (_[_++] = _), (_ = _));
      var _ = _;
      _ = _;
      var _ = 32 - _(_) - 1;
      ((_ &= ~(1 << _)), (_ += 1));
      var _ = 32 - _(_) + _;
      if (30 < _) {
        var _ = _ - (_ % 5);
        ((_ = (_ & ((1 << _) - 1)).toString(32)),
          (_ >>= _),
          (_ -= _),
          (_ = (1 << (32 - _(_) + _)) | (_ << _) | _),
          (_ = _ + _));
      } else ((_ = (1 << _) | (_ << _) | _), (_ = _));
    }
    function _(_) {
      _.return !== null && (_(_, 1), _(_, 1, 0));
    }
    function _(_) {
      for (; _ === _;)
        ((_ = _[--_]), (_[_] = null), (_ = _[--_]), (_[_] = null));
      for (; _ === _;)
        ((_ = _[--_]),
          (_[_] = null),
          (_ = _[--_]),
          (_[_] = null),
          (_ = _[--_]),
          (_[_] = null));
    }
    function _(_, _) {
      ((_[_++] = _),
        (_[_++] = _),
        (_[_++] = _),
        (_ = _._),
        (_ = _.overflow),
        (_ = _));
    }
    var _ = null,
      _ = null,
      _ = !1,
      _ = null,
      _ = !1,
      _ = Error(_(519));
    function _(_) {
      throw (
        _(
          _(
            Error(
              _(
                418,
                1 < arguments.length && arguments[1] !== void 0 && arguments[1]
                  ? `text`
                  : `HTML`,
                ``,
              ),
            ),
            _,
          ),
        ),
        _
      );
    }
    function _(_) {
      var _ = _.stateNode,
        _ = _.type,
        _ = _.memoizedProps;
      switch (((_[_] = _), (_[_] = _), _)) {
        case `dialog`:
          (_(`cancel`, _), _(`close`, _));
          break;
        case `iframe`:
        case `object`:
        case `embed`:
          _(`load`, _);
          break;
        case `video`:
        case `audio`:
          for (_ = 0; _ < _.length; _++) _(_[_], _);
          break;
        case `source`:
          _(`error`, _);
          break;
        case `img`:
        case `image`:
        case `link`:
          (_(`error`, _), _(`load`, _));
          break;
        case `details`:
          _(`toggle`, _);
          break;
        case `input`:
          (_(`invalid`, _),
            _(
              _,
              _.value,
              _.defaultValue,
              _.checked,
              _.defaultChecked,
              _.type,
              _.name,
              !0,
            ));
          break;
        case `select`:
          _(`invalid`, _);
          break;
        case `textarea`:
          (_(`invalid`, _), _(_, _.value, _.defaultValue, _.children));
      }
      ((_ = _.children),
        (typeof _ != `string` &&
          typeof _ != `number` &&
          typeof _ != `bigint`) ||
        _.textContent === `` + _ ||
        !0 === _.suppressHydrationWarning ||
        _(_.textContent, _)
          ? (_.popover != null && (_(`beforetoggle`, _), _(`toggle`, _)),
            _.onScroll != null && _(`scroll`, _),
            _.onScrollEnd != null && _(`scrollend`, _),
            _.onClick != null && (_.onclick = _),
            (_ = !0))
          : (_ = !1),
        _ || _(_, !0));
    }
    function _(_) {
      for (_ = _.return; _;)
        switch (_.tag) {
          case 5:
          case 31:
          case 13:
            _ = !1;
            return;
          case 27:
          case 3:
            _ = !0;
            return;
          default:
            _ = _.return;
        }
    }
    function _(_) {
      if (_ !== _) return !1;
      if (!_) return (_(_), (_ = !0), !1);
      var _ = _.tag,
        _;
      if (
        ((_ = _ !== 3 && _ !== 27) &&
          ((_ = _ === 5) &&
            ((_ = _.type),
            (_ = _ === `form` || _ === `button` || _(_.type, _.memoizedProps))),
          (_ = !_)),
        _ && _ && _(_),
        _(_),
        _ === 13)
      ) {
        if (((_ = _.memoizedState), (_ = _ === null ? null : _.dehydrated), !_))
          throw Error(_(317));
        _ = _(_);
      } else if (_ === 31) {
        if (((_ = _.memoizedState), (_ = _ === null ? null : _.dehydrated), !_))
          throw Error(_(317));
        _ = _(_);
      } else
        _ === 27
          ? ((_ = _), _(_.type) ? ((_ = _), (_ = null), (_ = _)) : (_ = _))
          : (_ = _ ? _(_.stateNode.nextSibling) : null);
      return !0;
    }
    function _() {
      ((_ = _ = null), (_ = !1));
    }
    function _() {
      var _ = _;
      return (
        _ !== null && (_ === null ? (_ = _) : _.push.apply(_, _), (_ = null)), _
      );
    }
    function _(_) {
      _ === null ? (_ = [_]) : _.push(_);
    }
    var _ = _(null),
      _ = null,
      _ = null;
    function _(_, _, _) {
      (_(_, _._currentValue), (_._currentValue = _));
    }
    function _(_) {
      ((_._currentValue = _.current), _(_));
    }
    function _(_, _, _) {
      for (; _ !== null;) {
        var _ = _.alternate;
        if (
          ((_.childLanes & _) === _
            ? _ !== null && (_.childLanes & _) !== _ && (_.childLanes |= _)
            : ((_.childLanes |= _), _ !== null && (_.childLanes |= _)),
          _ === _)
        )
          break;
        _ = _.return;
      }
    }
    function _(_, _, _, _) {
      var _ = _.child;
      for (_ !== null && (_.return = _); _ !== null;) {
        var _ = _.dependencies;
        if (_ !== null) {
          var _ = _.child;
          _ = _.firstContext;
          _: for (; _ !== null;) {
            var _ = _;
            _ = _;
            for (var _ = 0; _ < _.length; _++)
              if (_.context === _[_]) {
                ((_.lanes |= _),
                  (_ = _.alternate),
                  _ !== null && (_.lanes |= _),
                  _(_.return, _, _),
                  _ || (_ = null));
                break _;
              }
            _ = _.next;
          }
        } else if (_.tag === 18) {
          if (((_ = _.return), _ === null)) throw Error(_(341));
          ((_.lanes |= _),
            (_ = _.alternate),
            _ !== null && (_.lanes |= _),
            _(_, _, _),
            (_ = null));
        } else _ = _.child;
        if (_ !== null) _.return = _;
        else
          for (_ = _; _ !== null;) {
            if (_ === _) {
              _ = null;
              break;
            }
            if (((_ = _.sibling), _ !== null)) {
              ((_.return = _.return), (_ = _));
              break;
            }
            _ = _.return;
          }
        _ = _;
      }
    }
    function _(_, _, _, _) {
      _ = null;
      for (var _ = _, _ = !1; _ !== null;) {
        if (!_) {
          if (_.flags & 524288) _ = !0;
          else if (_.flags & 262144) break;
        }
        if (_.tag === 10) {
          var _ = _.alternate;
          if (_ === null) throw Error(_(387));
          if (((_ = _.memoizedProps), _ !== null)) {
            var _ = _.type;
            _(_.pendingProps.value, _.value) ||
              (_ === null ? (_ = [_]) : _.push(_));
          }
        } else if (_ === _.current) {
          if (((_ = _.alternate), _ === null)) throw Error(_(387));
          _.memoizedState.memoizedState !== _.memoizedState.memoizedState &&
            (_ === null ? (_ = [_]) : _.push(_));
        }
        _ = _.return;
      }
      (_ !== null && _(_, _, _, _), (_.flags |= 262144));
    }
    function _(_) {
      for (_ = _.firstContext; _ !== null;) {
        if (!_(_.context._currentValue, _.memoizedValue)) return !0;
        _ = _.next;
      }
      return !1;
    }
    function _(_) {
      ((_ = _),
        (_ = null),
        (_ = _.dependencies),
        _ !== null && (_.firstContext = null));
    }
    function _(_) {
      return _(_, _);
    }
    function _(_, _) {
      return (_ === null && _(_), _(_, _));
    }
    function _(_, _) {
      var _ = _._currentValue;
      if (
        ((_ = {
          context: _,
          memoizedValue: _,
          next: null,
        }),
        _ === null)
      ) {
        if (_ === null) throw Error(_(308));
        ((_ = _),
          (_.dependencies = {
            lanes: 0,
            firstContext: _,
          }),
          (_.flags |= 524288));
      } else _ = _.next = _;
      return _;
    }
    var _ =
        typeof AbortController < `u`
          ? AbortController
          : function () {
              var _ = [],
                _ = (this.signal = {
                  aborted: !1,
                  addEventListener: function (_, _) {
                    _.push(_);
                  },
                });
              this.abort = function () {
                ((_.aborted = !0),
                  _.forEach(function (_) {
                    return _();
                  }));
              };
            },
      _ = _.unstable_scheduleCallback,
      _ = _.unstable_NormalPriority,
      _ = {
        $$typeof: _,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function _() {
      return {
        controller: new _(),
        data: new Map(),
        refCount: 0,
      };
    }
    function _(_) {
      (_.refCount--,
        _.refCount === 0 &&
          _(_, function () {
            _.controller.abort();
          }));
    }
    var _ = null,
      _ = 0,
      _ = 0,
      _ = null;
    function _(_, _) {
      if (_ === null) {
        var _ = (_ = []);
        ((_ = 0),
          (_ = _()),
          (_ = {
            status: `pending`,
            value: void 0,
            then: function (_) {
              _.push(_);
            },
          }));
      }
      return (_++, _.then(_, _), _);
    }
    function _() {
      if (--_ === 0 && _ !== null) {
        _ !== null && (_.status = `fulfilled`);
        var _ = _;
        ((_ = null), (_ = 0), (_ = null));
        for (var _ = 0; _ < _.length; _++) (0, _[_])();
      }
    }
    function _(_, _) {
      var _ = [],
        _ = {
          status: `pending`,
          value: null,
          reason: null,
          then: function (_) {
            _.push(_);
          },
        };
      return (
        _.then(
          function () {
            ((_.status = `fulfilled`), (_.value = _));
            for (var _ = 0; _ < _.length; _++) (0, _[_])(_);
          },
          function (_) {
            for (_.status = `rejected`, _.reason = _, _ = 0; _ < _.length; _++)
              (0, _[_])(void 0);
          },
        ),
        _
      );
    }
    var _ = _._;
    _._ = function (_, _) {
      ((_ = _()),
        typeof _ == `object` && _ && typeof _.then == `function` && _(_, _),
        _ !== null && _(_, _));
    };
    var _ = _(null);
    function _() {
      var _ = _.current;
      return _ === null ? _.pooledCache : _;
    }
    function _(_, _) {
      _ === null ? _(_, _.current) : _(_, _.pool);
    }
    function _() {
      var _ = _();
      return _ === null
        ? null
        : {
            parent: _._currentValue,
            pool: _,
          };
    }
    var _ = Error(_(460)),
      _ = Error(_(474)),
      _ = Error(_(542)),
      _ = {
        then: function () {},
      };
    function _(_) {
      return ((_ = _.status), _ === `fulfilled` || _ === `rejected`);
    }
    function _(_, _, _) {
      switch (
        ((_ = _[_]),
        _ === void 0 ? _.push(_) : _ !== _ && (_.then(_, _), (_ = _)),
        _.status)
      ) {
        case `fulfilled`:
          return _.value;
        case `rejected`:
          throw ((_ = _.reason), _(_), _);
        default:
          if (typeof _.status == `string`) _.then(_, _);
          else {
            if (((_ = _), _ !== null && 100 < _.shellSuspendCounter))
              throw Error(_(482));
            ((_ = _),
              (_.status = `pending`),
              _.then(
                function (_) {
                  if (_.status === `pending`) {
                    var _ = _;
                    ((_.status = `fulfilled`), (_.value = _));
                  }
                },
                function (_) {
                  if (_.status === `pending`) {
                    var _ = _;
                    ((_.status = `rejected`), (_.reason = _));
                  }
                },
              ));
          }
          switch (_.status) {
            case `fulfilled`:
              return _.value;
            case `rejected`:
              throw ((_ = _.reason), _(_), _);
          }
          throw ((_ = _), _);
      }
    }
    function _(_) {
      try {
        var _ = _._init;
        return _(_._payload);
      } catch (_) {
        throw typeof _ == `object` && _ && typeof _.then == `function`
          ? ((_ = _), _)
          : _;
      }
    }
    var _ = null;
    function _() {
      if (_ === null) throw Error(_(459));
      var _ = _;
      return ((_ = null), _);
    }
    function _(_) {
      if (_ === _ || _ === _) throw Error(_(483));
    }
    var _ = null,
      _ = 0;
    function _(_) {
      var _ = _;
      return ((_ += 1), _ === null && (_ = []), _(_, _, _));
    }
    function _(_, _) {
      ((_ = _.props.ref), (_.ref = _ === void 0 ? null : _));
    }
    function _(_, _) {
      throw _.$$typeof === _
        ? Error(_(525))
        : ((_ = Object.prototype.toString.call(_)),
          Error(
            _(
              31,
              _ === `[object Object]`
                ? `object with keys {` + Object.keys(_).join(`, `) + `}`
                : _,
            ),
          ));
    }
    function _(_) {
      function _(_, _) {
        if (_) {
          var _ = _.deletions;
          _ === null ? ((_.deletions = [_]), (_.flags |= 16)) : _.push(_);
        }
      }
      function _(_, _) {
        if (!_) return null;
        for (; _ !== null;) (_(_, _), (_ = _.sibling));
        return null;
      }
      function _(_) {
        for (var _ = new Map(); _ !== null;)
          (_.key === null ? _.set(_.index, _) : _.set(_.key, _),
            (_ = _.sibling));
        return _;
      }
      function _(_, _) {
        return ((_ = _(_, _)), (_.index = 0), (_.sibling = null), _);
      }
      function _(_, _, _) {
        return (
          (_.index = _),
          _
            ? ((_ = _.alternate),
              _ === null
                ? ((_.flags |= 67108866), _)
                : ((_ = _.index), _ < _ ? ((_.flags |= 67108866), _) : _))
            : ((_.flags |= 1048576), _)
        );
      }
      function _(_) {
        return (_ && _.alternate === null && (_.flags |= 67108866), _);
      }
      function _(_, _, _, _) {
        return _ === null || _.tag !== 6
          ? ((_ = _(_, _.mode, _)), (_.return = _), _)
          : ((_ = _(_, _)), (_.return = _), _);
      }
      function _(_, _, _, _) {
        var _ = _.type;
        return _ === _
          ? _(_, _, _.props.children, _, _.key)
          : _ !== null &&
              (_.elementType === _ ||
                (typeof _ == `object` &&
                  _ &&
                  _.$$typeof === _ &&
                  _(_) === _.type))
            ? ((_ = _(_, _.props)), _(_, _), (_.return = _), _)
            : ((_ = _(_.type, _.key, _.props, null, _.mode, _)),
              _(_, _),
              (_.return = _),
              _);
      }
      function _(_, _, _, _) {
        return _ === null ||
          _.tag !== 4 ||
          _.stateNode.containerInfo !== _.containerInfo ||
          _.stateNode.implementation !== _.implementation
          ? ((_ = _(_, _.mode, _)), (_.return = _), _)
          : ((_ = _(_, _.children || [])), (_.return = _), _);
      }
      function _(_, _, _, _, _) {
        return _ === null || _.tag !== 7
          ? ((_ = _(_, _.mode, _, _)), (_.return = _), _)
          : ((_ = _(_, _)), (_.return = _), _);
      }
      function _(_, _, _) {
        if (
          (typeof _ == `string` && _ !== ``) ||
          typeof _ == `number` ||
          typeof _ == `bigint`
        )
          return ((_ = _(`` + _, _.mode, _)), (_.return = _), _);
        if (typeof _ == `object` && _) {
          switch (_.$$typeof) {
            case _:
              return (
                (_ = _(_.type, _.key, _.props, null, _.mode, _)),
                _(_, _),
                (_.return = _),
                _
              );
            case _:
              return ((_ = _(_, _.mode, _)), (_.return = _), _);
            case _:
              return ((_ = _(_)), _(_, _, _));
          }
          if (_(_) || _(_))
            return ((_ = _(_, _.mode, _, null)), (_.return = _), _);
          if (typeof _.then == `function`) return _(_, _(_), _);
          if (_.$$typeof === _) return _(_, _(_, _), _);
          _(_, _);
        }
        return null;
      }
      function _(_, _, _, _) {
        var _ = _ === null ? null : _.key;
        if (
          (typeof _ == `string` && _ !== ``) ||
          typeof _ == `number` ||
          typeof _ == `bigint`
        )
          return _ === null ? _(_, _, `` + _, _) : null;
        if (typeof _ == `object` && _) {
          switch (_.$$typeof) {
            case _:
              return _.key === _ ? _(_, _, _, _) : null;
            case _:
              return _.key === _ ? _(_, _, _, _) : null;
            case _:
              return ((_ = _(_)), _(_, _, _, _));
          }
          if (_(_) || _(_)) return _ === null ? _(_, _, _, _, null) : null;
          if (typeof _.then == `function`) return _(_, _, _(_), _);
          if (_.$$typeof === _) return _(_, _, _(_, _), _);
          _(_, _);
        }
        return null;
      }
      function _(_, _, _, _, _) {
        if (
          (typeof _ == `string` && _ !== ``) ||
          typeof _ == `number` ||
          typeof _ == `bigint`
        )
          return ((_ = _.get(_) || null), _(_, _, `` + _, _));
        if (typeof _ == `object` && _) {
          switch (_.$$typeof) {
            case _:
              return (
                (_ = _.get(_.key === null ? _ : _.key) || null), _(_, _, _, _)
              );
            case _:
              return (
                (_ = _.get(_.key === null ? _ : _.key) || null), _(_, _, _, _)
              );
            case _:
              return ((_ = _(_)), _(_, _, _, _, _));
          }
          if (_(_) || _(_))
            return ((_ = _.get(_) || null), _(_, _, _, _, null));
          if (typeof _.then == `function`) return _(_, _, _, _(_), _);
          if (_.$$typeof === _) return _(_, _, _, _(_, _), _);
          _(_, _);
        }
        return null;
      }
      function _(_, _, _, _) {
        for (
          var _ = null, _ = null, _ = _, _ = (_ = 0), _ = null;
          _ !== null && _ < _.length;
          _++
        ) {
          _.index > _ ? ((_ = _), (_ = null)) : (_ = _.sibling);
          var _ = _(_, _, _[_], _);
          if (_ === null) {
            _ === null && (_ = _);
            break;
          }
          (_ && _ && _.alternate === null && _(_, _),
            (_ = _(_, _, _)),
            _ === null ? (_ = _) : (_.sibling = _),
            (_ = _),
            (_ = _));
        }
        if (_ === _.length) return (_(_, _), _ && _(_, _), _);
        if (_ === null) {
          for (; _ < _.length; _++)
            ((_ = _(_, _[_], _)),
              _ !== null &&
                ((_ = _(_, _, _)),
                _ === null ? (_ = _) : (_.sibling = _),
                (_ = _)));
          return (_ && _(_, _), _);
        }
        for (_ = _(_); _ < _.length; _++)
          ((_ = _(_, _, _, _[_], _)),
            _ !== null &&
              (_ &&
                _.alternate !== null &&
                _.delete(_.key === null ? _ : _.key),
              (_ = _(_, _, _)),
              _ === null ? (_ = _) : (_.sibling = _),
              (_ = _)));
        return (
          _ &&
            _.forEach(function (_) {
              return _(_, _);
            }),
          _ && _(_, _),
          _
        );
      }
      function _(_, _, _, _) {
        if (_ == null) throw Error(_(151));
        for (
          var _ = null, _ = null, _ = _, _ = (_ = 0), _ = null, _ = _.next();
          _ !== null && !_.done;
          _++, _ = _.next()
        ) {
          _.index > _ ? ((_ = _), (_ = null)) : (_ = _.sibling);
          var _ = _(_, _, _.value, _);
          if (_ === null) {
            _ === null && (_ = _);
            break;
          }
          (_ && _ && _.alternate === null && _(_, _),
            (_ = _(_, _, _)),
            _ === null ? (_ = _) : (_.sibling = _),
            (_ = _),
            (_ = _));
        }
        if (_.done) return (_(_, _), _ && _(_, _), _);
        if (_ === null) {
          for (; !_.done; _++, _ = _.next())
            ((_ = _(_, _.value, _)),
              _ !== null &&
                ((_ = _(_, _, _)),
                _ === null ? (_ = _) : (_.sibling = _),
                (_ = _)));
          return (_ && _(_, _), _);
        }
        for (_ = _(_); !_.done; _++, _ = _.next())
          ((_ = _(_, _, _, _.value, _)),
            _ !== null &&
              (_ &&
                _.alternate !== null &&
                _.delete(_.key === null ? _ : _.key),
              (_ = _(_, _, _)),
              _ === null ? (_ = _) : (_.sibling = _),
              (_ = _)));
        return (
          _ &&
            _.forEach(function (_) {
              return _(_, _);
            }),
          _ && _(_, _),
          _
        );
      }
      function _(_, _, _, _) {
        if (
          (typeof _ == `object` &&
            _ &&
            _.type === _ &&
            _.key === null &&
            (_ = _.props.children),
          typeof _ == `object` && _)
        ) {
          switch (_.$$typeof) {
            case _:
              _: {
                for (var _ = _.key; _ !== null;) {
                  if (_.key === _) {
                    if (((_ = _.type), _ === _)) {
                      if (_.tag === 7) {
                        (_(_, _.sibling),
                          (_ = _(_, _.props.children)),
                          (_.return = _),
                          (_ = _));
                        break _;
                      }
                    } else if (
                      _.elementType === _ ||
                      (typeof _ == `object` &&
                        _ &&
                        _.$$typeof === _ &&
                        _(_) === _.type)
                    ) {
                      (_(_, _.sibling),
                        (_ = _(_, _.props)),
                        _(_, _),
                        (_.return = _),
                        (_ = _));
                      break _;
                    }
                    _(_, _);
                    break;
                  }
                  (_(_, _), (_ = _.sibling));
                }
                _.type === _
                  ? ((_ = _(_.props.children, _.mode, _, _.key)),
                    (_.return = _),
                    (_ = _))
                  : ((_ = _(_.type, _.key, _.props, null, _.mode, _)),
                    _(_, _),
                    (_.return = _),
                    (_ = _));
              }
              return _(_);
            case _:
              _: {
                for (_ = _.key; _ !== null;) {
                  if (_.key === _) {
                    if (
                      _.tag === 4 &&
                      _.stateNode.containerInfo === _.containerInfo &&
                      _.stateNode.implementation === _.implementation
                    ) {
                      (_(_, _.sibling),
                        (_ = _(_, _.children || [])),
                        (_.return = _),
                        (_ = _));
                      break _;
                    }
                    _(_, _);
                    break;
                  }
                  (_(_, _), (_ = _.sibling));
                }
                ((_ = _(_, _.mode, _)), (_.return = _), (_ = _));
              }
              return _(_);
            case _:
              return ((_ = _(_)), _(_, _, _, _));
          }
          if (_(_)) return _(_, _, _, _);
          if (_(_)) {
            if (((_ = _(_)), typeof _ != `function`)) throw Error(_(150));
            return ((_ = _.call(_)), _(_, _, _, _));
          }
          if (typeof _.then == `function`) return _(_, _, _(_), _);
          if (_.$$typeof === _) return _(_, _, _(_, _), _);
          _(_, _);
        }
        return (typeof _ == `string` && _ !== ``) ||
          typeof _ == `number` ||
          typeof _ == `bigint`
          ? ((_ = `` + _),
            _ !== null && _.tag === 6
              ? (_(_, _.sibling), (_ = _(_, _)), (_.return = _), (_ = _))
              : (_(_, _), (_ = _(_, _.mode, _)), (_.return = _), (_ = _)),
            _(_))
          : _(_, _);
      }
      return function (_, _, _, _) {
        try {
          _ = 0;
          var _ = _(_, _, _, _);
          return ((_ = null), _);
        } catch (_) {
          if (_ === _ || _ === _) throw _;
          var _ = _(29, _, null, _.mode);
          return ((_.lanes = _), (_.return = _), _);
        }
      };
    }
    var _ = _(!0),
      _ = _(!1),
      _ = !1;
    function _(_) {
      _.updateQueue = {
        baseState: _.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
          pending: null,
          lanes: 0,
          hiddenCallbacks: null,
        },
        callbacks: null,
      };
    }
    function _(_, _) {
      ((_ = _.updateQueue),
        _.updateQueue === _ &&
          (_.updateQueue = {
            baseState: _.baseState,
            firstBaseUpdate: _.firstBaseUpdate,
            lastBaseUpdate: _.lastBaseUpdate,
            shared: _.shared,
            callbacks: null,
          }));
    }
    function _(_) {
      return {
        lane: _,
        tag: 0,
        payload: null,
        callback: null,
        next: null,
      };
    }
    function _(_, _, _) {
      var _ = _.updateQueue;
      if (_ === null) return null;
      if (((_ = _.shared), _ & 2)) {
        var _ = _.pending;
        return (
          _ === null ? (_.next = _) : ((_.next = _.next), (_.next = _)),
          (_.pending = _),
          (_ = _(_)),
          _(_, null, _),
          _
        );
      }
      return (_(_, _, _, _), _(_));
    }
    function _(_, _, _) {
      if (((_ = _.updateQueue), _ !== null && ((_ = _.shared), _ & 4194048))) {
        var _ = _.lanes;
        ((_ &= _.pendingLanes), (_ |= _), (_.lanes = _), _(_, _));
      }
    }
    function _(_, _) {
      var _ = _.updateQueue,
        _ = _.alternate;
      if (_ !== null && ((_ = _.updateQueue), _ === _)) {
        var _ = null,
          _ = null;
        if (((_ = _.firstBaseUpdate), _ !== null)) {
          do {
            var _ = {
              lane: _.lane,
              tag: _.tag,
              payload: _.payload,
              callback: null,
              next: null,
            };
            (_ === null ? (_ = _ = _) : (_ = _.next = _), (_ = _.next));
          } while (_ !== null);
          _ === null ? (_ = _ = _) : (_ = _.next = _);
        } else _ = _ = _;
        ((_ = {
          baseState: _.baseState,
          firstBaseUpdate: _,
          lastBaseUpdate: _,
          shared: _.shared,
          callbacks: _.callbacks,
        }),
          (_.updateQueue = _));
      } else
        ((_ = _.lastBaseUpdate),
          _ === null ? (_.firstBaseUpdate = _) : (_.next = _),
          (_.lastBaseUpdate = _));
    }
    var _ = !1;
    function _() {
      if (_) {
        var _ = _;
        if (_ !== null) throw _;
      }
    }
    function _(_, _, _, _) {
      _ = !1;
      var _ = _.updateQueue;
      _ = !1;
      var _ = _.firstBaseUpdate,
        _ = _.lastBaseUpdate,
        _ = _.shared.pending;
      if (_ !== null) {
        _.shared.pending = null;
        var _ = _,
          _ = _.next;
        ((_.next = null), _ === null ? (_ = _) : (_.next = _), (_ = _));
        var _ = _.alternate;
        _ !== null &&
          ((_ = _.updateQueue),
          (_ = _.lastBaseUpdate),
          _ !== _ &&
            (_ === null ? (_.firstBaseUpdate = _) : (_.next = _),
            (_.lastBaseUpdate = _)));
      }
      if (_ !== null) {
        var _ = _.baseState;
        ((_ = 0), (_ = _ = _ = null), (_ = _));
        do {
          var _ = _.lane & -536870913,
            _ = _ !== _.lane;
          if (_ ? (_ & _) === _ : (_ & _) === _) {
            (_ !== 0 && _ === _ && (_ = !0),
              _ !== null &&
                (_ = _.next =
                  {
                    lane: 0,
                    tag: _.tag,
                    payload: _.payload,
                    callback: null,
                    next: null,
                  }));
            _: {
              var _ = _,
                _ = _;
              _ = _;
              var _ = _;
              switch (_.tag) {
                case 1:
                  if (((_ = _.payload), typeof _ == `function`)) {
                    _ = _.call(_, _, _);
                    break _;
                  }
                  _ = _;
                  break _;
                case 3:
                  _.flags = (_.flags & -65537) | 128;
                case 0:
                  if (
                    ((_ = _.payload),
                    (_ = typeof _ == `function` ? _.call(_, _, _) : _),
                    _ == null)
                  )
                    break _;
                  _ = _({}, _, _);
                  break _;
                case 2:
                  _ = !0;
              }
            }
            ((_ = _.callback),
              _ !== null &&
                ((_.flags |= 64),
                _ && (_.flags |= 8192),
                (_ = _.callbacks),
                _ === null ? (_.callbacks = [_]) : _.push(_)));
          } else
            ((_ = {
              lane: _,
              tag: _.tag,
              payload: _.payload,
              callback: _.callback,
              next: null,
            }),
              _ === null ? ((_ = _ = _), (_ = _)) : (_ = _.next = _),
              (_ |= _));
          if (((_ = _.next), _ === null)) {
            if (((_ = _.shared.pending), _ === null)) break;
            ((_ = _),
              (_ = _.next),
              (_.next = null),
              (_.lastBaseUpdate = _),
              (_.shared.pending = null));
          }
        } while (1);
        (_ === null && (_ = _),
          (_.baseState = _),
          (_.firstBaseUpdate = _),
          (_.lastBaseUpdate = _),
          _ === null && (_.shared.lanes = 0),
          (_ |= _),
          (_.lanes = _),
          (_.memoizedState = _));
      }
    }
    function _(_, _) {
      if (typeof _ != `function`) throw Error(_(191, _));
      _.call(_);
    }
    function _(_, _) {
      var _ = _.callbacks;
      if (_ !== null)
        for (_.callbacks = null, _ = 0; _ < _.length; _++) _(_[_], _);
    }
    var _ = _(null),
      _ = _(0);
    function _(_, _) {
      ((_ = _), _(_, _), _(_, _), (_ = _ | _.baseLanes));
    }
    function _() {
      (_(_, _), _(_, _.current));
    }
    function _() {
      ((_ = _.current), _(_), _(_));
    }
    var _ = _(null),
      _ = null;
    function _(_) {
      var _ = _.alternate;
      (_(_, _.current & 1),
        _(_, _),
        _ === null &&
          (_ === null || _.current !== null || _.memoizedState !== null) &&
          (_ = _));
    }
    function _(_) {
      (_(_, _.current), _(_, _), _ === null && (_ = _));
    }
    function _(_) {
      _.tag === 22 ? (_(_, _.current), _(_, _), _ === null && (_ = _)) : _(_);
    }
    function _() {
      (_(_, _.current), _(_, _.current));
    }
    function _(_) {
      (_(_), _ === _ && (_ = null), _(_));
    }
    var _ = _(0);
    function _(_) {
      for (var _ = _; _ !== null;) {
        if (_.tag === 13) {
          var _ = _.memoizedState;
          if (_ !== null && ((_ = _.dehydrated), _ === null || _(_) || _(_)))
            return _;
        } else if (
          _.tag === 19 &&
          (_.memoizedProps.revealOrder === `forwards` ||
            _.memoizedProps.revealOrder === `backwards` ||
            _.memoizedProps.revealOrder === `unstable_legacy-backwards` ||
            _.memoizedProps.revealOrder === `together`)
        ) {
          if (_.flags & 128) return _;
        } else if (_.child !== null) {
          ((_.child.return = _), (_ = _.child));
          continue;
        }
        if (_ === _) break;
        for (; _.sibling === null;) {
          if (_.return === null || _.return === _) return null;
          _ = _.return;
        }
        ((_.sibling.return = _.return), (_ = _.sibling));
      }
      return null;
    }
    var _ = 0,
      _ = null,
      _ = null,
      _ = null,
      _ = !1,
      _ = !1,
      _ = !1,
      _ = 0,
      _ = 0,
      _ = null,
      _ = 0;
    function _() {
      throw Error(_(321));
    }
    function _(_, _) {
      if (_ === null) return !1;
      for (var _ = 0; _ < _.length && _ < _.length; _++)
        if (!_(_[_], _[_])) return !1;
      return !0;
    }
    function _(_, _, _, _, _, _) {
      return (
        (_ = _),
        (_ = _),
        (_.memoizedState = null),
        (_.updateQueue = null),
        (_.lanes = 0),
        (_._ = _ === null || _.memoizedState === null ? _ : _),
        (_ = !1),
        (_ = _(_, _)),
        (_ = !1),
        _ && (_ = _(_, _, _, _)),
        _(_),
        _
      );
    }
    function _(_) {
      _._ = _;
      var _ = _ !== null && _.next !== null;
      if (((_ = 0), (_ = _ = _ = null), (_ = !1), (_ = 0), (_ = null), _))
        throw Error(_(300));
      _ === null || _ || ((_ = _.dependencies), _ !== null && _(_) && (_ = !0));
    }
    function _(_, _, _, _) {
      _ = _;
      var _ = 0;
      do {
        if ((_ && (_ = null), (_ = 0), (_ = !1), 25 <= _)) throw Error(_(301));
        if (((_ += 1), (_ = _ = null), _.updateQueue != null)) {
          var _ = _.updateQueue;
          ((_.lastEffect = null),
            (_.events = null),
            (_.stores = null),
            _.memoCache != null && (_.memoCache.index = 0));
        }
        ((_._ = _), (_ = _(_, _)));
      } while (_);
      return _;
    }
    function _() {
      var _ = _._,
        _ = _.useState()[0];
      return (
        (_ = typeof _.then == `function` ? _(_) : _),
        (_ = _.useState()[0]),
        (_ === null ? null : _.memoizedState) !== _ && (_.flags |= 1024),
        _
      );
    }
    function _() {
      var _ = _ !== 0;
      return ((_ = 0), _);
    }
    function _(_, _, _) {
      ((_.updateQueue = _.updateQueue), (_.flags &= -2053), (_.lanes &= ~_));
    }
    function _(_) {
      if (_) {
        for (_ = _.memoizedState; _ !== null;) {
          var _ = _.queue;
          (_ !== null && (_.pending = null), (_ = _.next));
        }
        _ = !1;
      }
      ((_ = 0), (_ = _ = _ = null), (_ = !1), (_ = _ = 0), (_ = null));
    }
    function _() {
      var _ = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (_ === null ? (_.memoizedState = _ = _) : (_ = _.next = _), _);
    }
    function _() {
      if (_ === null) {
        var _ = _.alternate;
        _ = _ === null ? null : _.memoizedState;
      } else _ = _.next;
      var _ = _ === null ? _.memoizedState : _.next;
      if (_ !== null) ((_ = _), (_ = _));
      else {
        if (_ === null)
          throw _.alternate === null ? Error(_(467)) : Error(_(310));
        ((_ = _),
          (_ = {
            memoizedState: _.memoizedState,
            baseState: _.baseState,
            baseQueue: _.baseQueue,
            queue: _.queue,
            next: null,
          }),
          _ === null ? (_.memoizedState = _ = _) : (_ = _.next = _));
      }
      return _;
    }
    function _() {
      return {
        lastEffect: null,
        events: null,
        stores: null,
        memoCache: null,
      };
    }
    function _(_) {
      var _ = _;
      return (
        (_ += 1),
        _ === null && (_ = []),
        (_ = _(_, _, _)),
        (_ = _),
        (_ === null ? _.memoizedState : _.next) === null &&
          ((_ = _.alternate),
          (_._ = _ === null || _.memoizedState === null ? _ : _)),
        _
      );
    }
    function _(_) {
      if (typeof _ == `object` && _) {
        if (typeof _.then == `function`) return _(_);
        if (_.$$typeof === _) return _(_);
      }
      throw Error(_(438, String(_)));
    }
    function _(_) {
      var _ = null,
        _ = _.updateQueue;
      if ((_ !== null && (_ = _.memoCache), _ == null)) {
        var _ = _.alternate;
        _ !== null &&
          ((_ = _.updateQueue),
          _ !== null &&
            ((_ = _.memoCache),
            _ != null &&
              (_ = {
                data: _.data.map(function (_) {
                  return _.slice();
                }),
                index: 0,
              })));
      }
      if (
        ((_ ??= {
          data: [],
          index: 0,
        }),
        _ === null && ((_ = _()), (_.updateQueue = _)),
        (_.memoCache = _),
        (_ = _.data[_.index]),
        _ === void 0)
      )
        for (_ = _.data[_.index] = Array(_), _ = 0; _ < _; _++) _[_] = _;
      return (_.index++, _);
    }
    function _(_, _) {
      return typeof _ == `function` ? _(_) : _;
    }
    function _(_) {
      return _(_(), _, _);
    }
    function _(_, _, _) {
      var _ = _.queue;
      if (_ === null) throw Error(_(311));
      _.lastRenderedReducer = _;
      var _ = _.baseQueue,
        _ = _.pending;
      if (_ !== null) {
        if (_ !== null) {
          var _ = _.next;
          ((_.next = _.next), (_.next = _));
        }
        ((_.baseQueue = _ = _), (_.pending = null));
      }
      if (((_ = _.baseState), _ === null)) _.memoizedState = _;
      else {
        _ = _.next;
        var _ = (_ = null),
          _ = null,
          _ = _,
          _ = !1;
        do {
          var _ = _.lane & -536870913;
          if (_ === _.lane ? (_ & _) === _ : (_ & _) === _) {
            var _ = _.revertLane;
            if (_ === 0)
              (_ !== null &&
                (_ = _.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: _.action,
                    hasEagerState: _.hasEagerState,
                    eagerState: _.eagerState,
                    next: null,
                  }),
                _ === _ && (_ = !0));
            else if ((_ & _) === _) {
              ((_ = _.next), _ === _ && (_ = !0));
              continue;
            } else
              ((_ = {
                lane: 0,
                revertLane: _.revertLane,
                gesture: null,
                action: _.action,
                hasEagerState: _.hasEagerState,
                eagerState: _.eagerState,
                next: null,
              }),
                _ === null ? ((_ = _ = _), (_ = _)) : (_ = _.next = _),
                (_.lanes |= _),
                (_ |= _));
            ((_ = _.action),
              _ && _(_, _),
              (_ = _.hasEagerState ? _.eagerState : _(_, _)));
          } else
            ((_ = {
              lane: _,
              revertLane: _.revertLane,
              gesture: _.gesture,
              action: _.action,
              hasEagerState: _.hasEagerState,
              eagerState: _.eagerState,
              next: null,
            }),
              _ === null ? ((_ = _ = _), (_ = _)) : (_ = _.next = _),
              (_.lanes |= _),
              (_ |= _));
          _ = _.next;
        } while (_ !== null && _ !== _);
        if (
          (_ === null ? (_ = _) : (_.next = _),
          !_(_, _.memoizedState) && ((_ = !0), _ && ((_ = _), _ !== null)))
        )
          throw _;
        ((_.memoizedState = _),
          (_.baseState = _),
          (_.baseQueue = _),
          (_.lastRenderedState = _));
      }
      return (_ === null && (_.lanes = 0), [_.memoizedState, _.dispatch]);
    }
    function _(_) {
      var _ = _(),
        _ = _.queue;
      if (_ === null) throw Error(_(311));
      _.lastRenderedReducer = _;
      var _ = _.dispatch,
        _ = _.pending,
        _ = _.memoizedState;
      if (_ !== null) {
        _.pending = null;
        var _ = (_ = _.next);
        do ((_ = _(_, _.action)), (_ = _.next));
        while (_ !== _);
        (_(_, _.memoizedState) || (_ = !0),
          (_.memoizedState = _),
          _.baseQueue === null && (_.baseState = _),
          (_.lastRenderedState = _));
      }
      return [_, _];
    }
    function _(_, _, _) {
      var _ = _,
        _ = _(),
        _ = _;
      if (_) {
        if (_ === void 0) throw Error(_(407));
        _ = _();
      } else _ = _();
      var _ = !_((_ || _).memoizedState, _);
      if (
        (_ && ((_.memoizedState = _), (_ = !0)),
        (_ = _.queue),
        _(_.bind(null, _, _, _), [_]),
        _.getSnapshot !== _ || _ || (_ !== null && _.memoizedState.tag & 1))
      ) {
        if (
          ((_.flags |= 2048),
          _(
            9,
            {
              destroy: void 0,
            },
            _.bind(null, _, _, _, _),
            null,
          ),
          _ === null)
        )
          throw Error(_(349));
        _ || _ & 127 || _(_, _, _);
      }
      return _;
    }
    function _(_, _, _) {
      ((_.flags |= 16384),
        (_ = {
          getSnapshot: _,
          value: _,
        }),
        (_ = _.updateQueue),
        _ === null
          ? ((_ = _()), (_.updateQueue = _), (_.stores = [_]))
          : ((_ = _.stores), _ === null ? (_.stores = [_]) : _.push(_)));
    }
    function _(_, _, _, _) {
      ((_.value = _), (_.getSnapshot = _), _(_) && _(_));
    }
    function _(_, _, _) {
      return _(function () {
        _(_) && _(_);
      });
    }
    function _(_) {
      var _ = _.getSnapshot;
      _ = _.value;
      try {
        var _ = _();
        return !_(_, _);
      } catch {
        return !0;
      }
    }
    function _(_) {
      var _ = _(_, 2);
      _ !== null && _(_, _, 2);
    }
    function _(_) {
      var _ = _();
      if (typeof _ == `function`) {
        var _ = _;
        if (((_ = _()), _)) {
          _(!0);
          try {
            _();
          } finally {
            _(!1);
          }
        }
      }
      return (
        (_.memoizedState = _.baseState = _),
        (_.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: _,
          lastRenderedState: _,
        }),
        _
      );
    }
    function _(_, _, _, _) {
      return ((_.baseState = _), _(_, _, typeof _ == `function` ? _ : _));
    }
    function _(_, _, _, _, _) {
      if (_(_)) throw Error(_(485));
      if (((_ = _.action), _ !== null)) {
        var _ = {
          payload: _,
          action: _,
          next: null,
          isTransition: !0,
          status: `pending`,
          value: null,
          reason: null,
          listeners: [],
          then: function (_) {
            _.listeners.push(_);
          },
        };
        (_._ === null ? (_.isTransition = !1) : _(!0),
          _(_),
          (_ = _.pending),
          _ === null
            ? ((_.next = _.pending = _), _(_, _))
            : ((_.next = _.next), (_.pending = _.next = _)));
      }
    }
    function _(_, _) {
      var _ = _.action,
        _ = _.payload,
        _ = _.state;
      if (_.isTransition) {
        var _ = _._,
          _ = {};
        _._ = _;
        try {
          var _ = _(_, _),
            _ = _._;
          (_ !== null && _(_, _), _(_, _, _));
        } catch (_) {
          _(_, _, _);
        } finally {
          (_ !== null && _.types !== null && (_.types = _.types), (_._ = _));
        }
      } else
        try {
          ((_ = _(_, _)), _(_, _, _));
        } catch (_) {
          _(_, _, _);
        }
    }
    function _(_, _, _) {
      typeof _ == `object` && _ && typeof _.then == `function`
        ? _.then(
            function (_) {
              _(_, _, _);
            },
            function (_) {
              return _(_, _, _);
            },
          )
        : _(_, _, _);
    }
    function _(_, _, _) {
      ((_.status = `fulfilled`),
        (_.value = _),
        _(_),
        (_.state = _),
        (_ = _.pending),
        _ !== null &&
          ((_ = _.next),
          _ === _
            ? (_.pending = null)
            : ((_ = _.next), (_.next = _), _(_, _))));
    }
    function _(_, _, _) {
      var _ = _.pending;
      if (((_.pending = null), _ !== null)) {
        _ = _.next;
        do ((_.status = `rejected`), (_.reason = _), _(_), (_ = _.next));
        while (_ !== _);
      }
      _.action = null;
    }
    function _(_) {
      _ = _.listeners;
      for (var _ = 0; _ < _.length; _++) (0, _[_])();
    }
    function _(_, _) {
      return _;
    }
    function _(_, _) {
      if (_) {
        var _ = _.formState;
        if (_ !== null) {
          _: {
            var _ = _;
            if (_) {
              if (_) {
                _: {
                  for (var _ = _, _ = _; _.nodeType !== 8;)
                    if (!_ || ((_ = _(_.nextSibling)), _ === null)) {
                      _ = null;
                      break _;
                    }
                  ((_ = _.data), (_ = _ === `F!` || _ === `F` ? _ : null));
                }
                if (_) {
                  ((_ = _(_.nextSibling)), (_ = _.data === `F!`));
                  break _;
                }
              }
              _(_);
            }
            _ = !1;
          }
          _ && (_ = _[0]);
        }
      }
      return (
        (_ = _()),
        (_.memoizedState = _.baseState = _),
        (_ = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: _,
          lastRenderedState: _,
        }),
        (_.queue = _),
        (_ = _.bind(null, _, _)),
        (_.dispatch = _),
        (_ = _(!1)),
        (_ = _.bind(null, _, !1, _.queue)),
        (_ = _()),
        (_ = {
          state: _,
          dispatch: null,
          action: _,
          pending: null,
        }),
        (_.queue = _),
        (_ = _.bind(null, _, _, _, _)),
        (_.dispatch = _),
        (_.memoizedState = _),
        [_, _, !1]
      );
    }
    function _(_) {
      return _(_(), _, _);
    }
    function _(_, _, _) {
      if (
        ((_ = _(_, _, _)[0]),
        (_ = _(_)[0]),
        typeof _ == `object` && _ && typeof _.then == `function`)
      )
        try {
          var _ = _(_);
        } catch (_) {
          throw _ === _ ? _ : _;
        }
      else _ = _;
      _ = _();
      var _ = _.queue,
        _ = _.dispatch;
      return (
        _ !== _.memoizedState &&
          ((_.flags |= 2048),
          _(
            9,
            {
              destroy: void 0,
            },
            _.bind(null, _, _),
            null,
          )),
        [_, _, _]
      );
    }
    function _(_, _) {
      _.action = _;
    }
    function _(_) {
      var _ = _(),
        _ = _;
      if (_ !== null) return _(_, _, _);
      (_(), (_ = _.memoizedState), (_ = _()));
      var _ = _.queue.dispatch;
      return ((_.memoizedState = _), [_, _, !1]);
    }
    function _(_, _, _, _) {
      return (
        (_ = {
          tag: _,
          create: _,
          deps: _,
          inst: _,
          next: null,
        }),
        (_ = _.updateQueue),
        _ === null && ((_ = _()), (_.updateQueue = _)),
        (_ = _.lastEffect),
        _ === null
          ? (_.lastEffect = _.next = _)
          : ((_ = _.next), (_.next = _), (_.next = _), (_.lastEffect = _)),
        _
      );
    }
    function _() {
      return _().memoizedState;
    }
    function _(_, _, _, _) {
      var _ = _();
      ((_.flags |= _),
        (_.memoizedState = _(
          1 | _,
          {
            destroy: void 0,
          },
          _,
          _ === void 0 ? null : _,
        )));
    }
    function _(_, _, _, _) {
      var _ = _();
      _ = _ === void 0 ? null : _;
      var _ = _.memoizedState.inst;
      _ !== null && _ !== null && _(_, _.memoizedState.deps)
        ? (_.memoizedState = _(_, _, _, _))
        : ((_.flags |= _), (_.memoizedState = _(1 | _, _, _, _)));
    }
    function _(_, _) {
      _(8390656, 8, _, _);
    }
    function _(_, _) {
      _(2048, 8, _, _);
    }
    function _(_) {
      _.flags |= 4;
      var _ = _.updateQueue;
      if (_ === null) ((_ = _()), (_.updateQueue = _), (_.events = [_]));
      else {
        var _ = _.events;
        _ === null ? (_.events = [_]) : _.push(_);
      }
    }
    function _(_) {
      var _ = _().memoizedState;
      return (
        _({
          ref: _,
          nextImpl: _,
        }),
        function () {
          if (_ & 2) throw Error(_(440));
          return _.impl.apply(void 0, arguments);
        }
      );
    }
    function _(_, _) {
      return _(4, 2, _, _);
    }
    function _(_, _) {
      return _(4, 4, _, _);
    }
    function _(_, _) {
      if (typeof _ == `function`) {
        _ = _();
        var _ = _(_);
        return function () {
          typeof _ == `function` ? _() : _(null);
        };
      }
      if (_ != null)
        return (
          (_ = _()),
          (_.current = _),
          function () {
            _.current = null;
          }
        );
    }
    function _(_, _, _) {
      ((_ = _ == null ? null : _.concat([_])), _(4, 4, _.bind(null, _, _), _));
    }
    function _() {}
    function _(_, _) {
      var _ = _();
      _ = _ === void 0 ? null : _;
      var _ = _.memoizedState;
      return _ !== null && _(_, _[1]) ? _[0] : ((_.memoizedState = [_, _]), _);
    }
    function _(_, _) {
      var _ = _();
      _ = _ === void 0 ? null : _;
      var _ = _.memoizedState;
      if (_ !== null && _(_, _[1])) return _[0];
      if (((_ = _()), _)) {
        _(!0);
        try {
          _();
        } finally {
          _(!1);
        }
      }
      return ((_.memoizedState = [_, _]), _);
    }
    function _(_, _, _) {
      return _ === void 0 || (_ & 1073741824 && !(_ & 261930))
        ? (_.memoizedState = _)
        : ((_.memoizedState = _), (_ = _()), (_.lanes |= _), (_ |= _), _);
    }
    function _(_, _, _, _) {
      return _(_, _)
        ? _
        : _.current === null
          ? !(_ & 42) || (_ & 1073741824 && !(_ & 261930))
            ? ((_ = !0), (_.memoizedState = _))
            : ((_ = _()), (_.lanes |= _), (_ |= _), _)
          : ((_ = _(_, _, _)), _(_, _) || (_ = !0), _);
    }
    function _(_, _, _, _, _) {
      var _ = _._;
      _._ = _ !== 0 && 8 > _ ? _ : 8;
      var _ = _._,
        _ = {};
      ((_._ = _), _(_, !1, _, _));
      try {
        var _ = _(),
          _ = _._;
        (_ !== null && _(_, _),
          typeof _ == `object` && _ && typeof _.then == `function`
            ? _(_, _, _(_, _), _(_))
            : _(_, _, _, _(_)));
      } catch (_) {
        _(
          _,
          _,
          {
            then: function () {},
            status: `rejected`,
            reason: _,
          },
          _(),
        );
      } finally {
        ((_._ = _),
          _ !== null && _.types !== null && (_.types = _.types),
          (_._ = _));
      }
    }
    function _() {}
    function _(_, _, _, _) {
      if (_.tag !== 5) throw Error(_(476));
      var _ = _(_).queue;
      _(
        _,
        _,
        _,
        _,
        _ === null
          ? _
          : function () {
              return (_(_), _(_));
            },
      );
    }
    function _(_) {
      var _ = _.memoizedState;
      if (_ !== null) return _;
      _ = {
        memoizedState: _,
        baseState: _,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: _,
          lastRenderedState: _,
        },
        next: null,
      };
      var _ = {};
      return (
        (_.next = {
          memoizedState: _,
          baseState: _,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: _,
            lastRenderedState: _,
          },
          next: null,
        }),
        (_.memoizedState = _),
        (_ = _.alternate),
        _ !== null && (_.memoizedState = _),
        _
      );
    }
    function _(_) {
      var _ = _(_);
      (_.next === null && (_ = _.alternate.memoizedState),
        _(_, _.next.queue, {}, _()));
    }
    function _() {
      return _(_);
    }
    function _() {
      return _().memoizedState;
    }
    function _() {
      return _().memoizedState;
    }
    function _(_) {
      for (var _ = _.return; _ !== null;) {
        switch (_.tag) {
          case 24:
          case 3:
            var _ = _();
            _ = _(_);
            var _ = _(_, _, _);
            (_ !== null && (_(_, _, _), _(_, _, _)),
              (_ = {
                cache: _(),
              }),
              (_.payload = _));
            return;
        }
        _ = _.return;
      }
    }
    function _(_, _, _) {
      var _ = _();
      ((_ = {
        lane: _,
        revertLane: 0,
        gesture: null,
        action: _,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        _(_)
          ? _(_, _)
          : ((_ = _(_, _, _, _)), _ !== null && (_(_, _, _), _(_, _, _))));
    }
    function _(_, _, _) {
      _(_, _, _, _());
    }
    function _(_, _, _, _) {
      var _ = {
        lane: _,
        revertLane: 0,
        gesture: null,
        action: _,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (_(_)) _(_, _);
      else {
        var _ = _.alternate;
        if (
          _.lanes === 0 &&
          (_ === null || _.lanes === 0) &&
          ((_ = _.lastRenderedReducer), _ !== null)
        )
          try {
            var _ = _.lastRenderedState,
              _ = _(_, _);
            if (((_.hasEagerState = !0), (_.eagerState = _), _(_, _)))
              return (_(_, _, _, 0), _ === null && _(), !1);
          } catch {}
        if (((_ = _(_, _, _, _)), _ !== null))
          return (_(_, _, _), _(_, _, _), !0);
      }
      return !1;
    }
    function _(_, _, _, _) {
      if (
        ((_ = {
          lane: 2,
          revertLane: _(),
          gesture: null,
          action: _,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        _(_))
      ) {
        if (_) throw Error(_(479));
      } else ((_ = _(_, _, _, 2)), _ !== null && _(_, _, 2));
    }
    function _(_) {
      var _ = _.alternate;
      return _ === _ || (_ !== null && _ === _);
    }
    function _(_, _) {
      _ = _ = !0;
      var _ = _.pending;
      (_ === null ? (_.next = _) : ((_.next = _.next), (_.next = _)),
        (_.pending = _));
    }
    function _(_, _, _) {
      if (_ & 4194048) {
        var _ = _.lanes;
        ((_ &= _.pendingLanes), (_ |= _), (_.lanes = _), _(_, _));
      }
    }
    var _ = {
      readContext: _,
      use: _,
      useCallback: _,
      useContext: _,
      useEffect: _,
      useImperativeHandle: _,
      useLayoutEffect: _,
      useInsertionEffect: _,
      useMemo: _,
      useReducer: _,
      useRef: _,
      useState: _,
      useDebugValue: _,
      useDeferredValue: _,
      useTransition: _,
      useSyncExternalStore: _,
      useId: _,
      useHostTransitionStatus: _,
      useFormState: _,
      useActionState: _,
      useOptimistic: _,
      useMemoCache: _,
      useCacheRefresh: _,
    };
    _.useEffectEvent = _;
    var _ = {
        readContext: _,
        use: _,
        useCallback: function (_, _) {
          return ((_().memoizedState = [_, _ === void 0 ? null : _]), _);
        },
        useContext: _,
        useEffect: _,
        useImperativeHandle: function (_, _, _) {
          ((_ = _ == null ? null : _.concat([_])),
            _(4194308, 4, _.bind(null, _, _), _));
        },
        useLayoutEffect: function (_, _) {
          return _(4194308, 4, _, _);
        },
        useInsertionEffect: function (_, _) {
          _(4, 2, _, _);
        },
        useMemo: function (_, _) {
          var _ = _();
          _ = _ === void 0 ? null : _;
          var _ = _();
          if (_) {
            _(!0);
            try {
              _();
            } finally {
              _(!1);
            }
          }
          return ((_.memoizedState = [_, _]), _);
        },
        useReducer: function (_, _, _) {
          var _ = _();
          if (_ !== void 0) {
            var _ = _(_);
            if (_) {
              _(!0);
              try {
                _(_);
              } finally {
                _(!1);
              }
            }
          } else _ = _;
          return (
            (_.memoizedState = _.baseState = _),
            (_ = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: _,
              lastRenderedState: _,
            }),
            (_.queue = _),
            (_ = _.dispatch = _.bind(null, _, _)),
            [_.memoizedState, _]
          );
        },
        useRef: function (_) {
          var _ = _();
          return (
            (_ = {
              current: _,
            }),
            (_.memoizedState = _)
          );
        },
        useState: function (_) {
          _ = _(_);
          var _ = _.queue,
            _ = _.bind(null, _, _);
          return ((_.dispatch = _), [_.memoizedState, _]);
        },
        useDebugValue: _,
        useDeferredValue: function (_, _) {
          return _(_(), _, _);
        },
        useTransition: function () {
          var _ = _(!1);
          return (
            (_ = _.bind(null, _, _.queue, !0, !1)),
            (_().memoizedState = _),
            [!1, _]
          );
        },
        useSyncExternalStore: function (_, _, _) {
          var _ = _,
            _ = _();
          if (_) {
            if (_ === void 0) throw Error(_(407));
            _ = _();
          } else {
            if (((_ = _()), _ === null)) throw Error(_(349));
            _ & 127 || _(_, _, _);
          }
          _.memoizedState = _;
          var _ = {
            value: _,
            getSnapshot: _,
          };
          return (
            (_.queue = _),
            _(_.bind(null, _, _, _), [_]),
            (_.flags |= 2048),
            _(
              9,
              {
                destroy: void 0,
              },
              _.bind(null, _, _, _, _),
              null,
            ),
            _
          );
        },
        useId: function () {
          var _ = _(),
            _ = _.identifierPrefix;
          if (_) {
            var _ = _,
              _ = _;
            ((_ = (_ & ~(1 << (32 - _(_) - 1))).toString(32) + _),
              (_ = `_` + _ + `R_` + _),
              (_ = _++),
              0 < _ && (_ += `H` + _.toString(32)),
              (_ += `_`));
          } else ((_ = _++), (_ = `_` + _ + `r_` + _.toString(32) + `_`));
          return (_.memoizedState = _);
        },
        useHostTransitionStatus: _,
        useFormState: _,
        useActionState: _,
        useOptimistic: function (_) {
          var _ = _();
          _.memoizedState = _.baseState = _;
          var _ = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (_.queue = _),
            (_ = _.bind(null, _, !0, _)),
            (_.dispatch = _),
            [_, _]
          );
        },
        useMemoCache: _,
        useCacheRefresh: function () {
          return (_().memoizedState = _.bind(null, _));
        },
        useEffectEvent: function (_) {
          var _ = _(),
            _ = {
              impl: _,
            };
          return (
            (_.memoizedState = _),
            function () {
              if (_ & 2) throw Error(_(440));
              return _.impl.apply(void 0, arguments);
            }
          );
        },
      },
      _ = {
        readContext: _,
        use: _,
        useCallback: _,
        useContext: _,
        useEffect: _,
        useImperativeHandle: _,
        useInsertionEffect: _,
        useLayoutEffect: _,
        useMemo: _,
        useReducer: _,
        useRef: _,
        useState: function () {
          return _(_);
        },
        useDebugValue: _,
        useDeferredValue: function (_, _) {
          return _(_(), _.memoizedState, _, _);
        },
        useTransition: function () {
          var _ = _(_)[0],
            _ = _().memoizedState;
          return [typeof _ == `boolean` ? _ : _(_), _];
        },
        useSyncExternalStore: _,
        useId: _,
        useHostTransitionStatus: _,
        useFormState: _,
        useActionState: _,
        useOptimistic: function (_, _) {
          return _(_(), _, _, _);
        },
        useMemoCache: _,
        useCacheRefresh: _,
      };
    _.useEffectEvent = _;
    var _ = {
      readContext: _,
      use: _,
      useCallback: _,
      useContext: _,
      useEffect: _,
      useImperativeHandle: _,
      useInsertionEffect: _,
      useLayoutEffect: _,
      useMemo: _,
      useReducer: _,
      useRef: _,
      useState: function () {
        return _(_);
      },
      useDebugValue: _,
      useDeferredValue: function (_, _) {
        var _ = _();
        return _ === null ? _(_, _, _) : _(_, _.memoizedState, _, _);
      },
      useTransition: function () {
        var _ = _(_)[0],
          _ = _().memoizedState;
        return [typeof _ == `boolean` ? _ : _(_), _];
      },
      useSyncExternalStore: _,
      useId: _,
      useHostTransitionStatus: _,
      useFormState: _,
      useActionState: _,
      useOptimistic: function (_, _) {
        var _ = _();
        return _ === null
          ? ((_.baseState = _), [_, _.queue.dispatch])
          : _(_, _, _, _);
      },
      useMemoCache: _,
      useCacheRefresh: _,
    };
    _.useEffectEvent = _;
    function _(_, _, _, _) {
      ((_ = _.memoizedState),
        (_ = _(_, _)),
        (_ = _ == null ? _ : _({}, _, _)),
        (_.memoizedState = _),
        _.lanes === 0 && (_.updateQueue.baseState = _));
    }
    var _ = {
      enqueueSetState: function (_, _, _) {
        _ = _._reactInternals;
        var _ = _(),
          _ = _(_);
        ((_.payload = _),
          _ != null && (_.callback = _),
          (_ = _(_, _, _)),
          _ !== null && (_(_, _, _), _(_, _, _)));
      },
      enqueueReplaceState: function (_, _, _) {
        _ = _._reactInternals;
        var _ = _(),
          _ = _(_);
        ((_.tag = 1),
          (_.payload = _),
          _ != null && (_.callback = _),
          (_ = _(_, _, _)),
          _ !== null && (_(_, _, _), _(_, _, _)));
      },
      enqueueForceUpdate: function (_, _) {
        _ = _._reactInternals;
        var _ = _(),
          _ = _(_);
        ((_.tag = 2),
          _ != null && (_.callback = _),
          (_ = _(_, _, _)),
          _ !== null && (_(_, _, _), _(_, _, _)));
      },
    };
    function _(_, _, _, _, _, _, _) {
      return (
        (_ = _.stateNode),
        typeof _.shouldComponentUpdate == `function`
          ? _.shouldComponentUpdate(_, _, _)
          : _.prototype && _.prototype.isPureReactComponent
            ? !_(_, _) || !_(_, _)
            : !0
      );
    }
    function _(_, _, _, _) {
      ((_ = _.state),
        typeof _.componentWillReceiveProps == `function` &&
          _.componentWillReceiveProps(_, _),
        typeof _.UNSAFE_componentWillReceiveProps == `function` &&
          _.UNSAFE_componentWillReceiveProps(_, _),
        _.state !== _ && _.enqueueReplaceState(_, _.state, null));
    }
    function _(_, _) {
      var _ = _;
      if (`ref` in _) for (var _ in ((_ = {}), _)) _ !== `ref` && (_[_] = _[_]);
      if ((_ = _.defaultProps))
        for (var _ in (_ === _ && (_ = _({}, _)), _))
          _[_] === void 0 && (_[_] = _[_]);
      return _;
    }
    function _(_) {
      _(_);
    }
    function _(_) {
      console.error(_);
    }
    function _(_) {
      _(_);
    }
    function _(_, _) {
      try {
        var _ = _.onUncaughtError;
        _(_.value, {
          componentStack: _.stack,
        });
      } catch (_) {
        setTimeout(function () {
          throw _;
        });
      }
    }
    function _(_, _, _) {
      try {
        var _ = _.onCaughtError;
        _(_.value, {
          componentStack: _.stack,
          errorBoundary: _.tag === 1 ? _.stateNode : null,
        });
      } catch (_) {
        setTimeout(function () {
          throw _;
        });
      }
    }
    function _(_, _, _) {
      return (
        (_ = _(_)),
        (_.tag = 3),
        (_.payload = {
          element: null,
        }),
        (_.callback = function () {
          _(_, _);
        }),
        _
      );
    }
    function _(_) {
      return ((_ = _(_)), (_.tag = 3), _);
    }
    function _(_, _, _, _) {
      var _ = _.type.getDerivedStateFromError;
      if (typeof _ == `function`) {
        var _ = _.value;
        ((_.payload = function () {
          return _(_);
        }),
          (_.callback = function () {
            _(_, _, _);
          }));
      }
      var _ = _.stateNode;
      _ !== null &&
        typeof _.componentDidCatch == `function` &&
        (_.callback = function () {
          (_(_, _, _),
            typeof _ != `function` &&
              (_ === null ? (_ = new Set([this])) : _.add(this)));
          var _ = _.stack;
          this.componentDidCatch(_.value, {
            componentStack: _ === null ? `` : _,
          });
        });
    }
    function _(_, _, _, _, _) {
      if (
        ((_.flags |= 32768),
        typeof _ == `object` && _ && typeof _.then == `function`)
      ) {
        if (
          ((_ = _.alternate),
          _ !== null && _(_, _, _, !0),
          (_ = _.current),
          _ !== null)
        ) {
          switch (_.tag) {
            case 31:
            case 13:
              return (
                _ === null ? _() : _.alternate === null && _ === 0 && (_ = 3),
                (_.flags &= -257),
                (_.flags |= 65536),
                (_.lanes = _),
                _ === _
                  ? (_.flags |= 16384)
                  : ((_ = _.updateQueue),
                    _ === null ? (_.updateQueue = new Set([_])) : _.add(_),
                    _(_, _, _)),
                !1
              );
            case 22:
              return (
                (_.flags |= 65536),
                _ === _
                  ? (_.flags |= 16384)
                  : ((_ = _.updateQueue),
                    _ === null
                      ? ((_ = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([_]),
                        }),
                        (_.updateQueue = _))
                      : ((_ = _.retryQueue),
                        _ === null ? (_.retryQueue = new Set([_])) : _.add(_)),
                    _(_, _, _)),
                !1
              );
          }
          throw Error(_(435, _.tag));
        }
        return (_(_, _, _), _(), !1);
      }
      if (_)
        return (
          (_ = _.current),
          _ === null
            ? (_ !== _ &&
                ((_ = Error(_(423), {
                  cause: _,
                })),
                _(_(_, _))),
              (_ = _.current.alternate),
              (_.flags |= 65536),
              (_ &= -_),
              (_.lanes |= _),
              (_ = _(_, _)),
              (_ = _(_.stateNode, _, _)),
              _(_, _),
              _ !== 4 && (_ = 2))
            : (!(_.flags & 65536) && (_.flags |= 256),
              (_.flags |= 65536),
              (_.lanes = _),
              _ !== _ &&
                ((_ = Error(_(422), {
                  cause: _,
                })),
                _(_(_, _)))),
          !1
        );
      var _ = Error(_(520), {
        cause: _,
      });
      if (
        ((_ = _(_, _)),
        _ === null ? (_ = [_]) : _.push(_),
        _ !== 4 && (_ = 2),
        _ === null)
      )
        return !0;
      ((_ = _(_, _)), (_ = _));
      do {
        switch (_.tag) {
          case 3:
            return (
              (_.flags |= 65536),
              (_ = _ & -_),
              (_.lanes |= _),
              (_ = _(_.stateNode, _, _)),
              _(_, _),
              !1
            );
          case 1:
            if (
              ((_ = _.type),
              (_ = _.stateNode),
              !(_.flags & 128) &&
                (typeof _.getDerivedStateFromError == `function` ||
                  (_ !== null &&
                    typeof _.componentDidCatch == `function` &&
                    (_ === null || !_.has(_)))))
            )
              return (
                (_.flags |= 65536),
                (_ &= -_),
                (_.lanes |= _),
                (_ = _(_)),
                _(_, _, _, _),
                _(_, _),
                !1
              );
        }
        _ = _.return;
      } while (_ !== null);
      return !1;
    }
    var _ = Error(_(461)),
      _ = !1;
    function _(_, _, _, _) {
      _.child = _ === null ? _(_, null, _, _) : _(_, _.child, _, _);
    }
    function _(_, _, _, _, _) {
      _ = _.render;
      var _ = _.ref;
      if (`ref` in _) {
        var _ = {};
        for (var _ in _) _ !== `ref` && (_[_] = _[_]);
      } else _ = _;
      return (
        _(_),
        (_ = _(_, _, _, _, _, _)),
        (_ = _()),
        _ !== null && !_
          ? (_(_, _, _), _(_, _, _))
          : (_ && _ && _(_), (_.flags |= 1), _(_, _, _, _), _.child)
      );
    }
    function _(_, _, _, _, _) {
      if (_ === null) {
        var _ = _.type;
        return typeof _ == `function` &&
          !_(_) &&
          _.defaultProps === void 0 &&
          _.compare === null
          ? ((_.tag = 15), (_.type = _), _(_, _, _, _, _))
          : ((_ = _(_.type, null, _, _, _.mode, _)),
            (_.ref = _.ref),
            (_.return = _),
            (_.child = _));
      }
      if (((_ = _.child), !_(_, _))) {
        var _ = _.memoizedProps;
        if (
          ((_ = _.compare),
          (_ = _ === null ? _ : _),
          _(_, _) && _.ref === _.ref)
        )
          return _(_, _, _);
      }
      return (
        (_.flags |= 1),
        (_ = _(_, _)),
        (_.ref = _.ref),
        (_.return = _),
        (_.child = _)
      );
    }
    function _(_, _, _, _, _) {
      if (_ !== null) {
        var _ = _.memoizedProps;
        if (_(_, _) && _.ref === _.ref) {
          if (((_ = !1), (_.pendingProps = _ = _), _(_, _)))
            _.flags & 131072 && (_ = !0);
          else return ((_.lanes = _.lanes), _(_, _, _));
        }
      }
      return _(_, _, _, _, _);
    }
    function _(_, _, _, _) {
      var _ = _.children,
        _ = _ === null ? null : _.memoizedState;
      if (
        (_ === null &&
          _.stateNode === null &&
          (_.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        _.mode === `hidden`)
      ) {
        if (_.flags & 128) {
          if (((_ = _ === null ? _ : _.baseLanes | _), _ !== null)) {
            for (_ = _.child = _.child, _ = 0; _ !== null;)
              ((_ = _ | _.lanes | _.childLanes), (_ = _.sibling));
            _ = _ & ~_;
          } else ((_ = 0), (_.child = null));
          return _(_, _, _, _, _);
        }
        if (_ & 536870912)
          ((_.memoizedState = {
            baseLanes: 0,
            cachePool: null,
          }),
            _ !== null && _(_, _ === null ? null : _.cachePool),
            _ === null ? _() : _(_, _),
            _(_));
        else
          return (
            (_ = _.lanes = 536870912),
            _(_, _, _ === null ? _ : _.baseLanes | _, _, _)
          );
      } else
        _ === null
          ? (_ !== null && _(_, null), _(), _(_))
          : (_(_, _.cachePool), _(_, _), _(_), (_.memoizedState = null));
      return (_(_, _, _, _), _.child);
    }
    function _(_, _) {
      return (
        (_ !== null && _.tag === 22) ||
          _.stateNode !== null ||
          (_.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        _.sibling
      );
    }
    function _(_, _, _, _, _) {
      var _ = _();
      return (
        (_ =
          _ === null
            ? null
            : {
                parent: _._currentValue,
                pool: _,
              }),
        (_.memoizedState = {
          baseLanes: _,
          cachePool: _,
        }),
        _ !== null && _(_, null),
        _(),
        _(_),
        _ !== null && _(_, _, _, !0),
        (_.childLanes = _),
        null
      );
    }
    function _(_, _) {
      return (
        (_ = _(
          {
            mode: _.mode,
            children: _.children,
          },
          _.mode,
        )),
        (_.ref = _.ref),
        (_.child = _),
        (_.return = _),
        _
      );
    }
    function _(_, _, _) {
      return (
        _(_, _.child, null, _),
        (_ = _(_, _.pendingProps)),
        (_.flags |= 2),
        _(_),
        (_.memoizedState = null),
        _
      );
    }
    function _(_, _, _) {
      var _ = _.pendingProps,
        _ = !!(_.flags & 128);
      if (((_.flags &= -129), _ === null)) {
        if (_) {
          if (_.mode === `hidden`)
            return ((_ = _(_, _)), (_.lanes = 536870912), _(null, _));
          if (
            (_(_),
            (_ = _)
              ? ((_ = _(_, _)),
                (_ = _ !== null && _.data === `&` ? _ : null),
                _ !== null &&
                  ((_.memoizedState = {
                    dehydrated: _,
                    treeContext:
                      _ === null
                        ? null
                        : {
                            _: _,
                            overflow: _,
                          },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (_ = _(_)),
                  (_.return = _),
                  (_.child = _),
                  (_ = _),
                  (_ = null)))
              : (_ = null),
            _ === null)
          )
            throw _(_);
          return ((_.lanes = 536870912), null);
        }
        return _(_, _);
      }
      var _ = _.memoizedState;
      if (_ !== null) {
        var _ = _.dehydrated;
        if ((_(_), _)) {
          if (_.flags & 256) ((_.flags &= -257), (_ = _(_, _, _)));
          else if (_.memoizedState !== null)
            ((_.child = _.child), (_.flags |= 128), (_ = null));
          else throw Error(_(558));
        } else if (
          (_ || _(_, _, _, !1), (_ = (_ & _.childLanes) !== 0), _ || _)
        ) {
          if (
            ((_ = _),
            _ !== null && ((_ = _(_, _)), _ !== 0 && _ !== _.retryLane))
          )
            throw ((_.retryLane = _), _(_, _), _(_, _, _), _);
          (_(), (_ = _(_, _, _)));
        } else
          ((_ = _.treeContext),
            (_ = _(_.nextSibling)),
            (_ = _),
            (_ = !0),
            (_ = null),
            (_ = !1),
            _ !== null && _(_, _),
            (_ = _(_, _)),
            (_.flags |= 4096));
        return _;
      }
      return (
        (_ = _(_.child, {
          mode: _.mode,
          children: _.children,
        })),
        (_.ref = _.ref),
        (_.child = _),
        (_.return = _),
        _
      );
    }
    function _(_, _) {
      var _ = _.ref;
      if (_ === null) _ !== null && _.ref !== null && (_.flags |= 4194816);
      else {
        if (typeof _ != `function` && typeof _ != `object`) throw Error(_(284));
        (_ === null || _.ref !== _) && (_.flags |= 4194816);
      }
    }
    function _(_, _, _, _, _) {
      return (
        _(_),
        (_ = _(_, _, _, _, void 0, _)),
        (_ = _()),
        _ !== null && !_
          ? (_(_, _, _), _(_, _, _))
          : (_ && _ && _(_), (_.flags |= 1), _(_, _, _, _), _.child)
      );
    }
    function _(_, _, _, _, _, _) {
      return (
        _(_),
        (_.updateQueue = null),
        (_ = _(_, _, _, _)),
        _(_),
        (_ = _()),
        _ !== null && !_
          ? (_(_, _, _), _(_, _, _))
          : (_ && _ && _(_), (_.flags |= 1), _(_, _, _, _), _.child)
      );
    }
    function _(_, _, _, _, _) {
      if ((_(_), _.stateNode === null)) {
        var _ = _,
          _ = _.contextType;
        (typeof _ == `object` && _ && (_ = _(_)),
          (_ = new _(_, _)),
          (_.memoizedState =
            _.state !== null && _.state !== void 0 ? _.state : null),
          (_.updater = _),
          (_.stateNode = _),
          (_._reactInternals = _),
          (_ = _.stateNode),
          (_.props = _),
          (_.state = _.memoizedState),
          (_.refs = {}),
          _(_),
          (_ = _.contextType),
          (_.context = typeof _ == `object` && _ ? _(_) : _),
          (_.state = _.memoizedState),
          (_ = _.getDerivedStateFromProps),
          typeof _ == `function` &&
            (_(_, _, _, _), (_.state = _.memoizedState)),
          typeof _.getDerivedStateFromProps == `function` ||
            typeof _.getSnapshotBeforeUpdate == `function` ||
            (typeof _.UNSAFE_componentWillMount != `function` &&
              typeof _.componentWillMount != `function`) ||
            ((_ = _.state),
            typeof _.componentWillMount == `function` && _.componentWillMount(),
            typeof _.UNSAFE_componentWillMount == `function` &&
              _.UNSAFE_componentWillMount(),
            _ !== _.state && _.enqueueReplaceState(_, _.state, null),
            _(_, _, _, _),
            _(),
            (_.state = _.memoizedState)),
          typeof _.componentDidMount == `function` && (_.flags |= 4194308),
          (_ = !0));
      } else if (_ === null) {
        _ = _.stateNode;
        var _ = _.memoizedProps,
          _ = _(_, _);
        _.props = _;
        var _ = _.context,
          _ = _.contextType;
        ((_ = _), typeof _ == `object` && _ && (_ = _(_)));
        var _ = _.getDerivedStateFromProps;
        ((_ =
          typeof _ == `function` ||
          typeof _.getSnapshotBeforeUpdate == `function`),
          (_ = _.pendingProps !== _),
          _ ||
            (typeof _.UNSAFE_componentWillReceiveProps != `function` &&
              typeof _.componentWillReceiveProps != `function`) ||
            ((_ || _ !== _) && _(_, _, _, _)),
          (_ = !1));
        var _ = _.memoizedState;
        ((_.state = _),
          _(_, _, _, _),
          _(),
          (_ = _.memoizedState),
          _ || _ !== _ || _
            ? (typeof _ == `function` && (_(_, _, _, _), (_ = _.memoizedState)),
              (_ = _ || _(_, _, _, _, _, _, _))
                ? (_ ||
                    (typeof _.UNSAFE_componentWillMount != `function` &&
                      typeof _.componentWillMount != `function`) ||
                    (typeof _.componentWillMount == `function` &&
                      _.componentWillMount(),
                    typeof _.UNSAFE_componentWillMount == `function` &&
                      _.UNSAFE_componentWillMount()),
                  typeof _.componentDidMount == `function` &&
                    (_.flags |= 4194308))
                : (typeof _.componentDidMount == `function` &&
                    (_.flags |= 4194308),
                  (_.memoizedProps = _),
                  (_.memoizedState = _)),
              (_.props = _),
              (_.state = _),
              (_.context = _),
              (_ = _))
            : (typeof _.componentDidMount == `function` && (_.flags |= 4194308),
              (_ = !1)));
      } else {
        ((_ = _.stateNode),
          _(_, _),
          (_ = _.memoizedProps),
          (_ = _(_, _)),
          (_.props = _),
          (_ = _.pendingProps),
          (_ = _.context),
          (_ = _.contextType),
          (_ = _),
          typeof _ == `object` && _ && (_ = _(_)),
          (_ = _.getDerivedStateFromProps),
          (_ =
            typeof _ == `function` ||
            typeof _.getSnapshotBeforeUpdate == `function`) ||
            (typeof _.UNSAFE_componentWillReceiveProps != `function` &&
              typeof _.componentWillReceiveProps != `function`) ||
            ((_ !== _ || _ !== _) && _(_, _, _, _)),
          (_ = !1),
          (_ = _.memoizedState),
          (_.state = _),
          _(_, _, _, _),
          _());
        var _ = _.memoizedState;
        _ !== _ ||
        _ !== _ ||
        _ ||
        (_ !== null && _.dependencies !== null && _(_.dependencies))
          ? (typeof _ == `function` && (_(_, _, _, _), (_ = _.memoizedState)),
            (_ =
              _ ||
              _(_, _, _, _, _, _, _) ||
              (_ !== null && _.dependencies !== null && _(_.dependencies)))
              ? (_ ||
                  (typeof _.UNSAFE_componentWillUpdate != `function` &&
                    typeof _.componentWillUpdate != `function`) ||
                  (typeof _.componentWillUpdate == `function` &&
                    _.componentWillUpdate(_, _, _),
                  typeof _.UNSAFE_componentWillUpdate == `function` &&
                    _.UNSAFE_componentWillUpdate(_, _, _)),
                typeof _.componentDidUpdate == `function` && (_.flags |= 4),
                typeof _.getSnapshotBeforeUpdate == `function` &&
                  (_.flags |= 1024))
              : (typeof _.componentDidUpdate != `function` ||
                  (_ === _.memoizedProps && _ === _.memoizedState) ||
                  (_.flags |= 4),
                typeof _.getSnapshotBeforeUpdate != `function` ||
                  (_ === _.memoizedProps && _ === _.memoizedState) ||
                  (_.flags |= 1024),
                (_.memoizedProps = _),
                (_.memoizedState = _)),
            (_.props = _),
            (_.state = _),
            (_.context = _),
            (_ = _))
          : (typeof _.componentDidUpdate != `function` ||
              (_ === _.memoizedProps && _ === _.memoizedState) ||
              (_.flags |= 4),
            typeof _.getSnapshotBeforeUpdate != `function` ||
              (_ === _.memoizedProps && _ === _.memoizedState) ||
              (_.flags |= 1024),
            (_ = !1));
      }
      return (
        (_ = _),
        _(_, _),
        (_ = !!(_.flags & 128)),
        _ || _
          ? ((_ = _.stateNode),
            (_ =
              _ && typeof _.getDerivedStateFromError != `function`
                ? null
                : _.render()),
            (_.flags |= 1),
            _ !== null && _
              ? ((_.child = _(_, _.child, null, _)),
                (_.child = _(_, null, _, _)))
              : _(_, _, _, _),
            (_.memoizedState = _.state),
            (_ = _.child))
          : (_ = _(_, _, _)),
        _
      );
    }
    function _(_, _, _, _) {
      return (_(), (_.flags |= 256), _(_, _, _, _), _.child);
    }
    var _ = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function _(_) {
      return {
        baseLanes: _,
        cachePool: _(),
      };
    }
    function _(_, _, _) {
      return ((_ = _ === null ? 0 : _.childLanes & ~_), _ && (_ |= _), _);
    }
    function _(_, _, _) {
      var _ = _.pendingProps,
        _ = !1,
        _ = !!(_.flags & 128),
        _;
      if (
        ((_ = _) ||
          (_ = _ !== null && _.memoizedState === null ? !1 : !!(_.current & 2)),
        _ && ((_ = !0), (_.flags &= -129)),
        (_ = !!(_.flags & 32)),
        (_.flags &= -33),
        _ === null)
      ) {
        if (_) {
          if (
            (_ ? _(_) : _(_),
            (_ = _)
              ? ((_ = _(_, _)),
                (_ = _ !== null && _.data !== `&` ? _ : null),
                _ !== null &&
                  ((_.memoizedState = {
                    dehydrated: _,
                    treeContext:
                      _ === null
                        ? null
                        : {
                            _: _,
                            overflow: _,
                          },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (_ = _(_)),
                  (_.return = _),
                  (_.child = _),
                  (_ = _),
                  (_ = null)))
              : (_ = null),
            _ === null)
          )
            throw _(_);
          return (_(_) ? (_.lanes = 32) : (_.lanes = 536870912), null);
        }
        var _ = _.children;
        return (
          (_ = _.fallback),
          _
            ? (_(_),
              (_ = _.mode),
              (_ = _(
                {
                  mode: `hidden`,
                  children: _,
                },
                _,
              )),
              (_ = _(_, _, _, null)),
              (_.return = _),
              (_.return = _),
              (_.sibling = _),
              (_.child = _),
              (_ = _.child),
              (_.memoizedState = _(_)),
              (_.childLanes = _(_, _, _)),
              (_.memoizedState = _),
              _(null, _))
            : (_(_), _(_, _))
        );
      }
      var _ = _.memoizedState;
      if (_ !== null && ((_ = _.dehydrated), _ !== null)) {
        if (_)
          _.flags & 256
            ? (_(_), (_.flags &= -257), (_ = _(_, _, _)))
            : _.memoizedState === null
              ? (_(_),
                (_ = _.fallback),
                (_ = _.mode),
                (_ = _(
                  {
                    mode: `visible`,
                    children: _.children,
                  },
                  _,
                )),
                (_ = _(_, _, _, null)),
                (_.flags |= 2),
                (_.return = _),
                (_.return = _),
                (_.sibling = _),
                (_.child = _),
                _(_, _.child, null, _),
                (_ = _.child),
                (_.memoizedState = _(_)),
                (_.childLanes = _(_, _, _)),
                (_.memoizedState = _),
                (_ = _(null, _)))
              : (_(_), (_.child = _.child), (_.flags |= 128), (_ = null));
        else if ((_(_), _(_))) {
          if (((_ = _.nextSibling && _.nextSibling.dataset), _)) var _ = _.dgst;
          ((_ = _),
            (_ = Error(_(419))),
            (_.stack = ``),
            (_.digest = _),
            _({
              value: _,
              source: null,
              stack: null,
            }),
            (_ = _(_, _, _)));
        } else if (
          (_ || _(_, _, _, !1), (_ = (_ & _.childLanes) !== 0), _ || _)
        ) {
          if (
            ((_ = _),
            _ !== null && ((_ = _(_, _)), _ !== 0 && _ !== _.retryLane))
          )
            throw ((_.retryLane = _), _(_, _), _(_, _, _), _);
          (_(_) || _(), (_ = _(_, _, _)));
        } else
          _(_)
            ? ((_.flags |= 192), (_.child = _.child), (_ = null))
            : ((_ = _.treeContext),
              (_ = _(_.nextSibling)),
              (_ = _),
              (_ = !0),
              (_ = null),
              (_ = !1),
              _ !== null && _(_, _),
              (_ = _(_, _.children)),
              (_.flags |= 4096));
        return _;
      }
      return _
        ? (_(_),
          (_ = _.fallback),
          (_ = _.mode),
          (_ = _.child),
          (_ = _.sibling),
          (_ = _(_, {
            mode: `hidden`,
            children: _.children,
          })),
          (_.subtreeFlags = _.subtreeFlags & 65011712),
          _ === null ? ((_ = _(_, _, _, null)), (_.flags |= 2)) : (_ = _(_, _)),
          (_.return = _),
          (_.return = _),
          (_.sibling = _),
          (_.child = _),
          _(null, _),
          (_ = _.child),
          (_ = _.child.memoizedState),
          _ === null
            ? (_ = _(_))
            : ((_ = _.cachePool),
              _ === null
                ? (_ = _())
                : ((_ = _._currentValue),
                  (_ =
                    _.parent === _
                      ? _
                      : {
                          parent: _,
                          pool: _,
                        })),
              (_ = {
                baseLanes: _.baseLanes | _,
                cachePool: _,
              })),
          (_.memoizedState = _),
          (_.childLanes = _(_, _, _)),
          (_.memoizedState = _),
          _(_.child, _))
        : (_(_),
          (_ = _.child),
          (_ = _.sibling),
          (_ = _(_, {
            mode: `visible`,
            children: _.children,
          })),
          (_.return = _),
          (_.sibling = null),
          _ !== null &&
            ((_ = _.deletions),
            _ === null ? ((_.deletions = [_]), (_.flags |= 16)) : _.push(_)),
          (_.child = _),
          (_.memoizedState = null),
          _);
    }
    function _(_, _) {
      return (
        (_ = _(
          {
            mode: `visible`,
            children: _,
          },
          _.mode,
        )),
        (_.return = _),
        (_.child = _)
      );
    }
    function _(_, _) {
      return ((_ = _(22, _, null, _)), (_.lanes = 0), _);
    }
    function _(_, _, _) {
      return (
        _(_, _.child, null, _),
        (_ = _(_, _.pendingProps.children)),
        (_.flags |= 2),
        (_.memoizedState = null),
        _
      );
    }
    function _(_, _, _) {
      _.lanes |= _;
      var _ = _.alternate;
      (_ !== null && (_.lanes |= _), _(_.return, _, _));
    }
    function _(_, _, _, _, _, _) {
      var _ = _.memoizedState;
      _ === null
        ? (_.memoizedState = {
            isBackwards: _,
            rendering: null,
            renderingStartTime: 0,
            last: _,
            tail: _,
            tailMode: _,
            treeForkCount: _,
          })
        : ((_.isBackwards = _),
          (_.rendering = null),
          (_.renderingStartTime = 0),
          (_.last = _),
          (_.tail = _),
          (_.tailMode = _),
          (_.treeForkCount = _));
    }
    function _(_, _, _) {
      var _ = _.pendingProps,
        _ = _.revealOrder,
        _ = _.tail;
      _ = _.children;
      var _ = _.current,
        _ = !!(_ & 2);
      if (
        (_ ? ((_ = (_ & 1) | 2), (_.flags |= 128)) : (_ &= 1),
        _(_, _),
        _(_, _, _, _),
        (_ = _ ? _ : 0),
        !_ && _ !== null && _.flags & 128)
      )
        _: for (_ = _.child; _ !== null;) {
          if (_.tag === 13) _.memoizedState !== null && _(_, _, _);
          else if (_.tag === 19) _(_, _, _);
          else if (_.child !== null) {
            ((_.child.return = _), (_ = _.child));
            continue;
          }
          if (_ === _) break _;
          for (; _.sibling === null;) {
            if (_.return === null || _.return === _) break _;
            _ = _.return;
          }
          ((_.sibling.return = _.return), (_ = _.sibling));
        }
      switch (_) {
        case `forwards`:
          for (_ = _.child, _ = null; _ !== null;)
            ((_ = _.alternate),
              _ !== null && _(_) === null && (_ = _),
              (_ = _.sibling));
          ((_ = _),
            _ === null
              ? ((_ = _.child), (_.child = null))
              : ((_ = _.sibling), (_.sibling = null)),
            _(_, !1, _, _, _, _));
          break;
        case `backwards`:
        case `unstable_legacy-backwards`:
          for (_ = null, _ = _.child, _.child = null; _ !== null;) {
            if (((_ = _.alternate), _ !== null && _(_) === null)) {
              _.child = _;
              break;
            }
            ((_ = _.sibling), (_.sibling = _), (_ = _), (_ = _));
          }
          _(_, !0, _, null, _, _);
          break;
        case `together`:
          _(_, !1, null, null, void 0, _);
          break;
        default:
          _.memoizedState = null;
      }
      return _.child;
    }
    function _(_, _, _) {
      if (
        (_ !== null && (_.dependencies = _.dependencies),
        (_ |= _.lanes),
        (_ & _.childLanes) === 0)
      ) {
        if (_ !== null) {
          if ((_(_, _, _, !1), (_ & _.childLanes) === 0)) return null;
        } else return null;
      }
      if (_ !== null && _.child !== _.child) throw Error(_(153));
      if (_.child !== null) {
        for (
          _ = _.child, _ = _(_, _.pendingProps), _.child = _, _.return = _;
          _.sibling !== null;
        )
          ((_ = _.sibling),
            (_ = _.sibling = _(_, _.pendingProps)),
            (_.return = _));
        _.sibling = null;
      }
      return _.child;
    }
    function _(_, _) {
      return (
        (_.lanes & _) !== 0 || ((_ = _.dependencies), !!(_ !== null && _(_)))
      );
    }
    function _(_, _, _) {
      switch (_.tag) {
        case 3:
          (_(_, _.stateNode.containerInfo),
            _(_, _, _.memoizedState.cache),
            _());
          break;
        case 27:
        case 5:
          _(_);
          break;
        case 4:
          _(_, _.stateNode.containerInfo);
          break;
        case 10:
          _(_, _.type, _.memoizedProps.value);
          break;
        case 31:
          if (_.memoizedState !== null) return ((_.flags |= 128), _(_), null);
          break;
        case 13:
          var _ = _.memoizedState;
          if (_ !== null)
            return _.dehydrated === null
              ? (_ & _.child.childLanes) === 0
                ? (_(_), (_ = _(_, _, _)), _ === null ? null : _.sibling)
                : _(_, _, _)
              : (_(_), (_.flags |= 128), null);
          _(_);
          break;
        case 19:
          var _ = !!(_.flags & 128);
          if (
            ((_ = (_ & _.childLanes) !== 0),
            (_ ||= (_(_, _, _, !1), (_ & _.childLanes) !== 0)),
            _)
          ) {
            if (_) return _(_, _, _);
            _.flags |= 128;
          }
          if (
            ((_ = _.memoizedState),
            _ !== null &&
              ((_.rendering = null), (_.tail = null), (_.lastEffect = null)),
            _(_, _.current),
            _)
          )
            break;
          return null;
        case 22:
          return ((_.lanes = 0), _(_, _, _, _.pendingProps));
        case 24:
          _(_, _, _.memoizedState.cache);
      }
      return _(_, _, _);
    }
    function _(_, _, _) {
      if (_ !== null) {
        if (_.memoizedProps !== _.pendingProps) _ = !0;
        else {
          if (!_(_, _) && !(_.flags & 128)) return ((_ = !1), _(_, _, _));
          _ = !!(_.flags & 131072);
        }
      } else ((_ = !1), _ && _.flags & 1048576 && _(_, _, _.index));
      switch (((_.lanes = 0), _.tag)) {
        case 16:
          _: {
            var _ = _.pendingProps;
            if (((_ = _(_.elementType)), (_.type = _), typeof _ == `function`))
              _(_)
                ? ((_ = _(_, _)), (_.tag = 1), (_ = _(null, _, _, _, _)))
                : ((_.tag = 0), (_ = _(null, _, _, _, _)));
            else {
              if (_ != null) {
                var _ = _.$$typeof;
                if (_ === _) {
                  ((_.tag = 11), (_ = _(null, _, _, _, _)));
                  break _;
                }
                if (_ === _) {
                  ((_.tag = 14), (_ = _(null, _, _, _, _)));
                  break _;
                }
              }
              throw ((_ = _(_) || _), Error(_(306, _, ``)));
            }
          }
          return _;
        case 0:
          return _(_, _, _.type, _.pendingProps, _);
        case 1:
          return ((_ = _.type), (_ = _(_, _.pendingProps)), _(_, _, _, _, _));
        case 3:
          _: {
            if ((_(_, _.stateNode.containerInfo), _ === null))
              throw Error(_(387));
            _ = _.pendingProps;
            var _ = _.memoizedState;
            ((_ = _.element), _(_, _), _(_, _, null, _));
            var _ = _.memoizedState;
            if (
              ((_ = _.cache),
              _(_, _, _),
              _ !== _.cache && _(_, [_], _, !0),
              _(),
              (_ = _.element),
              _.isDehydrated)
            ) {
              if (
                ((_ = {
                  element: _,
                  isDehydrated: !1,
                  cache: _.cache,
                }),
                (_.updateQueue.baseState = _),
                (_.memoizedState = _),
                _.flags & 256)
              ) {
                _ = _(_, _, _, _);
                break _;
              }
              if (_ !== _) {
                ((_ = _(Error(_(424)), _)), _(_), (_ = _(_, _, _, _)));
                break _;
              }
              switch (((_ = _.stateNode.containerInfo), _.nodeType)) {
                case 9:
                  _ = _.body;
                  break;
                default:
                  _ = _.nodeName === `HTML` ? _.ownerDocument.body : _;
              }
              for (
                _ = _(_.firstChild),
                  _ = _,
                  _ = !0,
                  _ = null,
                  _ = !0,
                  _ = _(_, null, _, _),
                  _.child = _;
                _;
              )
                ((_.flags = (_.flags & -3) | 4096), (_ = _.sibling));
            } else {
              if ((_(), _ === _)) {
                _ = _(_, _, _);
                break _;
              }
              _(_, _, _, _);
            }
            _ = _.child;
          }
          return _;
        case 26:
          return (
            _(_, _),
            _ === null
              ? (_ = _(_.type, null, _.pendingProps, null))
                ? (_.memoizedState = _)
                : _ ||
                  ((_ = _.type),
                  (_ = _.pendingProps),
                  (_ = _(_.current).createElement(_)),
                  (_[_] = _),
                  (_[_] = _),
                  _(_, _, _),
                  _(_),
                  (_.stateNode = _))
              : (_.memoizedState = _(
                  _.type,
                  _.memoizedProps,
                  _.pendingProps,
                  _.memoizedState,
                )),
            null
          );
        case 27:
          return (
            _(_),
            _ === null &&
              _ &&
              ((_ = _.stateNode = _(_.type, _.pendingProps, _.current)),
              (_ = _),
              (_ = !0),
              (_ = _),
              _(_.type) ? ((_ = _), (_ = _(_.firstChild))) : (_ = _)),
            _(_, _, _.pendingProps.children, _),
            _(_, _),
            _ === null && (_.flags |= 4194304),
            _.child
          );
        case 5:
          return (
            _ === null &&
              _ &&
              ((_ = _ = _) &&
                ((_ = _(_, _.type, _.pendingProps, _)),
                _ === null
                  ? (_ = !1)
                  : ((_.stateNode = _),
                    (_ = _),
                    (_ = _(_.firstChild)),
                    (_ = !1),
                    (_ = !0))),
              _ || _(_)),
            _(_),
            (_ = _.type),
            (_ = _.pendingProps),
            (_ = _ === null ? null : _.memoizedProps),
            (_ = _.children),
            _(_, _) ? (_ = null) : _ !== null && _(_, _) && (_.flags |= 32),
            _.memoizedState !== null &&
              ((_ = _(_, _, _, null, null, _)), (_._currentValue = _)),
            _(_, _),
            _(_, _, _, _),
            _.child
          );
        case 6:
          return (
            _ === null &&
              _ &&
              ((_ = _ = _) &&
                ((_ = _(_, _.pendingProps, _)),
                _ === null
                  ? (_ = !1)
                  : ((_.stateNode = _), (_ = _), (_ = null), (_ = !0))),
              _ || _(_)),
            null
          );
        case 13:
          return _(_, _, _);
        case 4:
          return (
            _(_, _.stateNode.containerInfo),
            (_ = _.pendingProps),
            _ === null ? (_.child = _(_, null, _, _)) : _(_, _, _, _),
            _.child
          );
        case 11:
          return _(_, _, _.type, _.pendingProps, _);
        case 7:
          return (_(_, _, _.pendingProps, _), _.child);
        case 8:
          return (_(_, _, _.pendingProps.children, _), _.child);
        case 12:
          return (_(_, _, _.pendingProps.children, _), _.child);
        case 10:
          return (
            (_ = _.pendingProps),
            _(_, _.type, _.value),
            _(_, _, _.children, _),
            _.child
          );
        case 9:
          return (
            (_ = _.type._context),
            (_ = _.pendingProps.children),
            _(_),
            (_ = _(_)),
            (_ = _(_)),
            (_.flags |= 1),
            _(_, _, _, _),
            _.child
          );
        case 14:
          return _(_, _, _.type, _.pendingProps, _);
        case 15:
          return _(_, _, _.type, _.pendingProps, _);
        case 19:
          return _(_, _, _);
        case 31:
          return _(_, _, _);
        case 22:
          return _(_, _, _, _.pendingProps);
        case 24:
          return (
            _(_),
            (_ = _(_)),
            _ === null
              ? ((_ = _()),
                _ === null &&
                  ((_ = _),
                  (_ = _()),
                  (_.pooledCache = _),
                  _.refCount++,
                  _ !== null && (_.pooledCacheLanes |= _),
                  (_ = _)),
                (_.memoizedState = {
                  parent: _,
                  cache: _,
                }),
                _(_),
                _(_, _, _))
              : ((_.lanes & _) !== 0 && (_(_, _), _(_, null, null, _), _()),
                (_ = _.memoizedState),
                (_ = _.memoizedState),
                _.parent === _
                  ? ((_ = _.cache),
                    _(_, _, _),
                    _ !== _.cache && _(_, [_], _, !0))
                  : ((_ = {
                      parent: _,
                      cache: _,
                    }),
                    (_.memoizedState = _),
                    _.lanes === 0 &&
                      (_.memoizedState = _.updateQueue.baseState = _),
                    _(_, _, _))),
            _(_, _, _.pendingProps.children, _),
            _.child
          );
        case 29:
          throw _.pendingProps;
      }
      throw Error(_(156, _.tag));
    }
    function _(_) {
      _.flags |= 4;
    }
    function _(_, _, _, _, _) {
      if (((_ = !!(_.mode & 32)) && (_ = !1), _)) {
        if (((_.flags |= 16777216), (_ & 335544128) === _)) {
          if (_.stateNode.complete) _.flags |= 8192;
          else if (_()) _.flags |= 8192;
          else throw ((_ = _), _);
        }
      } else _.flags &= -16777217;
    }
    function _(_, _) {
      if (_.type !== `stylesheet` || _.state.loading & 4) _.flags &= -16777217;
      else if (((_.flags |= 16777216), !_(_))) {
        if (_()) _.flags |= 8192;
        else throw ((_ = _), _);
      }
    }
    function _(_, _) {
      (_ !== null && (_.flags |= 4),
        _.flags & 16384 &&
          ((_ = _.tag === 22 ? 536870912 : _()), (_.lanes |= _), (_ |= _)));
    }
    function _(_, _) {
      if (!_)
        switch (_.tailMode) {
          case `hidden`:
            _ = _.tail;
            for (var _ = null; _ !== null;)
              (_.alternate !== null && (_ = _), (_ = _.sibling));
            _ === null ? (_.tail = null) : (_.sibling = null);
            break;
          case `collapsed`:
            _ = _.tail;
            for (var _ = null; _ !== null;)
              (_.alternate !== null && (_ = _), (_ = _.sibling));
            _ === null
              ? _ || _.tail === null
                ? (_.tail = null)
                : (_.tail.sibling = null)
              : (_.sibling = null);
        }
    }
    function _(_) {
      var _ = _.alternate !== null && _.alternate.child === _.child,
        _ = 0,
        _ = 0;
      if (_)
        for (var _ = _.child; _ !== null;)
          ((_ |= _.lanes | _.childLanes),
            (_ |= _.subtreeFlags & 65011712),
            (_ |= _.flags & 65011712),
            (_.return = _),
            (_ = _.sibling));
      else
        for (_ = _.child; _ !== null;)
          ((_ |= _.lanes | _.childLanes),
            (_ |= _.subtreeFlags),
            (_ |= _.flags),
            (_.return = _),
            (_ = _.sibling));
      return ((_.subtreeFlags |= _), (_.childLanes = _), _);
    }
    function _(_, _, _) {
      var _ = _.pendingProps;
      switch ((_(_), _.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (_(_), null);
        case 1:
          return (_(_), null);
        case 3:
          return (
            (_ = _.stateNode),
            (_ = null),
            _ !== null && (_ = _.memoizedState.cache),
            _.memoizedState.cache !== _ && (_.flags |= 2048),
            _(_),
            _(),
            _.pendingContext &&
              ((_.context = _.pendingContext), (_.pendingContext = null)),
            (_ === null || _.child === null) &&
              (_(_)
                ? _(_)
                : _ === null ||
                  (_.memoizedState.isDehydrated && !(_.flags & 256)) ||
                  ((_.flags |= 1024), _())),
            _(_),
            null
          );
        case 26:
          var _ = _.type,
            _ = _.memoizedState;
          return (
            _ === null
              ? (_(_),
                _ === null ? (_(_), _(_, _, null, _, _)) : (_(_), _(_, _)))
              : _
                ? _ === _.memoizedState
                  ? (_(_), (_.flags &= -16777217))
                  : (_(_), _(_), _(_, _))
                : ((_ = _.memoizedProps),
                  _ !== _ && _(_),
                  _(_),
                  _(_, _, _, _, _)),
            null
          );
        case 27:
          if (
            (_(_),
            (_ = _.current),
            (_ = _.type),
            _ !== null && _.stateNode != null)
          )
            _.memoizedProps !== _ && _(_);
          else {
            if (!_) {
              if (_.stateNode === null) throw Error(_(166));
              return (_(_), null);
            }
            ((_ = _.current),
              _(_) ? _(_, _) : ((_ = _(_, _, _)), (_.stateNode = _), _(_)));
          }
          return (_(_), null);
        case 5:
          if ((_(_), (_ = _.type), _ !== null && _.stateNode != null))
            _.memoizedProps !== _ && _(_);
          else {
            if (!_) {
              if (_.stateNode === null) throw Error(_(166));
              return (_(_), null);
            }
            if (((_ = _.current), _(_))) _(_, _);
            else {
              var _ = _(_.current);
              switch (_) {
                case 1:
                  _ = _.createElementNS(`http://www.w3.org/2000/svg`, _);
                  break;
                case 2:
                  _ = _.createElementNS(
                    `http://www.w3.org/1998/Math/MathML`,
                    _,
                  );
                  break;
                default:
                  switch (_) {
                    case `svg`:
                      _ = _.createElementNS(`http://www.w3.org/2000/svg`, _);
                      break;
                    case `math`:
                      _ = _.createElementNS(
                        `http://www.w3.org/1998/Math/MathML`,
                        _,
                      );
                      break;
                    case `script`:
                      ((_ = _.createElement(`div`)),
                        (_.innerHTML = `<script><\/script>`),
                        (_ = _.removeChild(_.firstChild)));
                      break;
                    case `select`:
                      ((_ =
                        typeof _._ == `string`
                          ? _.createElement(`select`, {
                              _: _._,
                            })
                          : _.createElement(`select`)),
                        _.multiple
                          ? (_.multiple = !0)
                          : _.size && (_.size = _.size));
                      break;
                    default:
                      _ =
                        typeof _._ == `string`
                          ? _.createElement(_, {
                              _: _._,
                            })
                          : _.createElement(_);
                  }
              }
              ((_[_] = _), (_[_] = _));
              _: for (_ = _.child; _ !== null;) {
                if (_.tag === 5 || _.tag === 6) _.appendChild(_.stateNode);
                else if (_.tag !== 4 && _.tag !== 27 && _.child !== null) {
                  ((_.child.return = _), (_ = _.child));
                  continue;
                }
                if (_ === _) break _;
                for (; _.sibling === null;) {
                  if (_.return === null || _.return === _) break _;
                  _ = _.return;
                }
                ((_.sibling.return = _.return), (_ = _.sibling));
              }
              _.stateNode = _;
              _: switch ((_(_, _, _), _)) {
                case `button`:
                case `input`:
                case `select`:
                case `textarea`:
                  _ = !!_.autoFocus;
                  break _;
                case `img`:
                  _ = !0;
                  break _;
                default:
                  _ = !1;
              }
              _ && _(_);
            }
          }
          return (
            _(_),
            _(
              _,
              _.type,
              _ === null ? null : _.memoizedProps,
              _.pendingProps,
              _,
            ),
            null
          );
        case 6:
          if (_ && _.stateNode != null) _.memoizedProps !== _ && _(_);
          else {
            if (typeof _ != `string` && _.stateNode === null)
              throw Error(_(166));
            if (((_ = _.current), _(_))) {
              if (
                ((_ = _.stateNode),
                (_ = _.memoizedProps),
                (_ = null),
                (_ = _),
                _ !== null)
              )
                switch (_.tag) {
                  case 27:
                  case 5:
                    _ = _.memoizedProps;
                }
              ((_[_] = _),
                (_ = !!(
                  _.nodeValue === _ ||
                  (_ !== null && !0 === _.suppressHydrationWarning) ||
                  _(_.nodeValue, _)
                )),
                _ || _(_, !0));
            } else
              ((_ = _(_).createTextNode(_)), (_[_] = _), (_.stateNode = _));
          }
          return (_(_), null);
        case 31:
          if (((_ = _.memoizedState), _ === null || _.memoizedState !== null)) {
            if (((_ = _(_)), _ !== null)) {
              if (_ === null) {
                if (!_) throw Error(_(318));
                if (
                  ((_ = _.memoizedState),
                  (_ = _ === null ? null : _.dehydrated),
                  !_)
                )
                  throw Error(_(557));
                _[_] = _;
              } else
                (_(),
                  !(_.flags & 128) && (_.memoizedState = null),
                  (_.flags |= 4));
              (_(_), (_ = !1));
            } else
              ((_ = _()),
                _ !== null &&
                  _.memoizedState !== null &&
                  (_.memoizedState.hydrationErrors = _),
                (_ = !0));
            if (!_) return _.flags & 256 ? (_(_), _) : (_(_), null);
            if (_.flags & 128) throw Error(_(558));
          }
          return (_(_), null);
        case 13:
          if (
            ((_ = _.memoizedState),
            _ === null ||
              (_.memoizedState !== null && _.memoizedState.dehydrated !== null))
          ) {
            if (((_ = _(_)), _ !== null && _.dehydrated !== null)) {
              if (_ === null) {
                if (!_) throw Error(_(318));
                if (
                  ((_ = _.memoizedState),
                  (_ = _ === null ? null : _.dehydrated),
                  !_)
                )
                  throw Error(_(317));
                _[_] = _;
              } else
                (_(),
                  !(_.flags & 128) && (_.memoizedState = null),
                  (_.flags |= 4));
              (_(_), (_ = !1));
            } else
              ((_ = _()),
                _ !== null &&
                  _.memoizedState !== null &&
                  (_.memoizedState.hydrationErrors = _),
                (_ = !0));
            if (!_) return _.flags & 256 ? (_(_), _) : (_(_), null);
          }
          return (
            _(_),
            _.flags & 128
              ? ((_.lanes = _), _)
              : ((_ = _ !== null),
                (_ = _ !== null && _.memoizedState !== null),
                _ &&
                  ((_ = _.child),
                  (_ = null),
                  _.alternate !== null &&
                    _.alternate.memoizedState !== null &&
                    _.alternate.memoizedState.cachePool !== null &&
                    (_ = _.alternate.memoizedState.cachePool.pool),
                  (_ = null),
                  _.memoizedState !== null &&
                    _.memoizedState.cachePool !== null &&
                    (_ = _.memoizedState.cachePool.pool),
                  _ !== _ && (_.flags |= 2048)),
                _ !== _ && _ && (_.child.flags |= 8192),
                _(_, _.updateQueue),
                _(_),
                null)
          );
        case 4:
          return (_(), _ === null && _(_.stateNode.containerInfo), _(_), null);
        case 10:
          return (_(_.type), _(_), null);
        case 19:
          if ((_(_), (_ = _.memoizedState), _ === null)) return (_(_), null);
          if (((_ = !!(_.flags & 128)), (_ = _.rendering), _ === null)) {
            if (_) _(_, !1);
            else {
              if (_ !== 0 || (_ !== null && _.flags & 128))
                for (_ = _.child; _ !== null;) {
                  if (((_ = _(_)), _ !== null)) {
                    for (
                      _.flags |= 128,
                        _(_, !1),
                        _ = _.updateQueue,
                        _.updateQueue = _,
                        _(_, _),
                        _.subtreeFlags = 0,
                        _ = _,
                        _ = _.child;
                      _ !== null;
                    )
                      (_(_, _), (_ = _.sibling));
                    return (
                      _(_, (_.current & 1) | 2),
                      _ && _(_, _.treeForkCount),
                      _.child
                    );
                  }
                  _ = _.sibling;
                }
              _.tail !== null &&
                _() > _ &&
                ((_.flags |= 128), (_ = !0), _(_, !1), (_.lanes = 4194304));
            }
          } else {
            if (!_) {
              if (((_ = _(_)), _ !== null)) {
                if (
                  ((_.flags |= 128),
                  (_ = !0),
                  (_ = _.updateQueue),
                  (_.updateQueue = _),
                  _(_, _),
                  _(_, !0),
                  _.tail === null &&
                    _.tailMode === `hidden` &&
                    !_.alternate &&
                    !_)
                )
                  return (_(_), null);
              } else
                2 * _() - _.renderingStartTime > _ &&
                  _ !== 536870912 &&
                  ((_.flags |= 128), (_ = !0), _(_, !1), (_.lanes = 4194304));
            }
            _.isBackwards
              ? ((_.sibling = _.child), (_.child = _))
              : ((_ = _.last),
                _ === null ? (_.child = _) : (_.sibling = _),
                (_.last = _));
          }
          return _.tail === null
            ? (_(_), null)
            : ((_ = _.tail),
              (_.rendering = _),
              (_.tail = _.sibling),
              (_.renderingStartTime = _()),
              (_.sibling = null),
              (_ = _.current),
              _(_, _ ? (_ & 1) | 2 : _ & 1),
              _ && _(_, _.treeForkCount),
              _);
        case 22:
        case 23:
          return (
            _(_),
            _(),
            (_ = _.memoizedState !== null),
            _ === null
              ? _ && (_.flags |= 8192)
              : (_.memoizedState !== null) !== _ && (_.flags |= 8192),
            _
              ? _ & 536870912 &&
                !(_.flags & 128) &&
                (_(_), _.subtreeFlags & 6 && (_.flags |= 8192))
              : _(_),
            (_ = _.updateQueue),
            _ !== null && _(_, _.retryQueue),
            (_ = null),
            _ !== null &&
              _.memoizedState !== null &&
              _.memoizedState.cachePool !== null &&
              (_ = _.memoizedState.cachePool.pool),
            (_ = null),
            _.memoizedState !== null &&
              _.memoizedState.cachePool !== null &&
              (_ = _.memoizedState.cachePool.pool),
            _ !== _ && (_.flags |= 2048),
            _ !== null && _(_),
            null
          );
        case 24:
          return (
            (_ = null),
            _ !== null && (_ = _.memoizedState.cache),
            _.memoizedState.cache !== _ && (_.flags |= 2048),
            _(_),
            _(_),
            null
          );
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(_(156, _.tag));
    }
    function _(_, _) {
      switch ((_(_), _.tag)) {
        case 1:
          return (
            (_ = _.flags),
            _ & 65536 ? ((_.flags = (_ & -65537) | 128), _) : null
          );
        case 3:
          return (
            _(_),
            _(),
            (_ = _.flags),
            _ & 65536 && !(_ & 128) ? ((_.flags = (_ & -65537) | 128), _) : null
          );
        case 26:
        case 27:
        case 5:
          return (_(_), null);
        case 31:
          if (_.memoizedState !== null) {
            if ((_(_), _.alternate === null)) throw Error(_(340));
            _();
          }
          return (
            (_ = _.flags),
            _ & 65536 ? ((_.flags = (_ & -65537) | 128), _) : null
          );
        case 13:
          if (
            (_(_), (_ = _.memoizedState), _ !== null && _.dehydrated !== null)
          ) {
            if (_.alternate === null) throw Error(_(340));
            _();
          }
          return (
            (_ = _.flags),
            _ & 65536 ? ((_.flags = (_ & -65537) | 128), _) : null
          );
        case 19:
          return (_(_), null);
        case 4:
          return (_(), null);
        case 10:
          return (_(_.type), null);
        case 22:
        case 23:
          return (
            _(_),
            _(),
            _ !== null && _(_),
            (_ = _.flags),
            _ & 65536 ? ((_.flags = (_ & -65537) | 128), _) : null
          );
        case 24:
          return (_(_), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function _(_, _) {
      switch ((_(_), _.tag)) {
        case 3:
          (_(_), _());
          break;
        case 26:
        case 27:
        case 5:
          _(_);
          break;
        case 4:
          _();
          break;
        case 31:
          _.memoizedState !== null && _(_);
          break;
        case 13:
          _(_);
          break;
        case 19:
          _(_);
          break;
        case 10:
          _(_.type);
          break;
        case 22:
        case 23:
          (_(_), _(), _ !== null && _(_));
          break;
        case 24:
          _(_);
      }
    }
    function _(_, _) {
      try {
        var _ = _.updateQueue,
          _ = _ === null ? null : _.lastEffect;
        if (_ !== null) {
          var _ = _.next;
          _ = _;
          do {
            if ((_.tag & _) === _) {
              _ = void 0;
              var _ = _.create,
                _ = _.inst;
              ((_ = _()), (_.destroy = _));
            }
            _ = _.next;
          } while (_ !== _);
        }
      } catch (_) {
        _(_, _.return, _);
      }
    }
    function _(_, _, _) {
      try {
        var _ = _.updateQueue,
          _ = _ === null ? null : _.lastEffect;
        if (_ !== null) {
          var _ = _.next;
          _ = _;
          do {
            if ((_.tag & _) === _) {
              var _ = _.inst,
                _ = _.destroy;
              if (_ !== void 0) {
                ((_.destroy = void 0), (_ = _));
                var _ = _,
                  _ = _;
                try {
                  _();
                } catch (_) {
                  _(_, _, _);
                }
              }
            }
            _ = _.next;
          } while (_ !== _);
        }
      } catch (_) {
        _(_, _.return, _);
      }
    }
    function _(_) {
      var _ = _.updateQueue;
      if (_ !== null) {
        var _ = _.stateNode;
        try {
          _(_, _);
        } catch (_) {
          _(_, _.return, _);
        }
      }
    }
    function _(_, _, _) {
      ((_.props = _(_.type, _.memoizedProps)), (_.state = _.memoizedState));
      try {
        _.componentWillUnmount();
      } catch (_) {
        _(_, _, _);
      }
    }
    function _(_, _) {
      try {
        var _ = _.ref;
        if (_ !== null) {
          switch (_.tag) {
            case 26:
            case 27:
            case 5:
              var _ = _.stateNode;
              break;
            case 30:
              _ = _.stateNode;
              break;
            default:
              _ = _.stateNode;
          }
          typeof _ == `function` ? (_.refCleanup = _(_)) : (_.current = _);
        }
      } catch (_) {
        _(_, _, _);
      }
    }
    function _(_, _) {
      var _ = _.ref,
        _ = _.refCleanup;
      if (_ !== null) {
        if (typeof _ == `function`)
          try {
            _();
          } catch (_) {
            _(_, _, _);
          } finally {
            ((_.refCleanup = null),
              (_ = _.alternate),
              _ != null && (_.refCleanup = null));
          }
        else if (typeof _ == `function`)
          try {
            _(null);
          } catch (_) {
            _(_, _, _);
          }
        else _.current = null;
      }
    }
    function _(_) {
      var _ = _.type,
        _ = _.memoizedProps,
        _ = _.stateNode;
      try {
        _: switch (_) {
          case `button`:
          case `input`:
          case `select`:
          case `textarea`:
            _.autoFocus && _.focus();
            break _;
          case `img`:
            _.src ? (_.src = _.src) : _.srcSet && (_.srcset = _.srcSet);
        }
      } catch (_) {
        _(_, _.return, _);
      }
    }
    function _(_, _, _) {
      try {
        var _ = _.stateNode;
        (_(_, _.type, _, _), (_[_] = _));
      } catch (_) {
        _(_, _.return, _);
      }
    }
    function _(_) {
      return (
        _.tag === 5 ||
        _.tag === 3 ||
        _.tag === 26 ||
        (_.tag === 27 && _(_.type)) ||
        _.tag === 4
      );
    }
    function _(_) {
      _: for (;;) {
        for (; _.sibling === null;) {
          if (_.return === null || _(_.return)) return null;
          _ = _.return;
        }
        for (
          _.sibling.return = _.return, _ = _.sibling;
          _.tag !== 5 && _.tag !== 6 && _.tag !== 18;
        ) {
          if (
            (_.tag === 27 && _(_.type)) ||
            _.flags & 2 ||
            _.child === null ||
            _.tag === 4
          )
            continue _;
          ((_.child.return = _), (_ = _.child));
        }
        if (!(_.flags & 2)) return _.stateNode;
      }
    }
    function _(_, _, _) {
      var _ = _.tag;
      if (_ === 5 || _ === 6)
        ((_ = _.stateNode),
          _
            ? (_.nodeType === 9
                ? _.body
                : _.nodeName === `HTML`
                  ? _.ownerDocument.body
                  : _
              ).insertBefore(_, _)
            : ((_ =
                _.nodeType === 9
                  ? _.body
                  : _.nodeName === `HTML`
                    ? _.ownerDocument.body
                    : _),
              _.appendChild(_),
              (_ = _._reactRootContainer),
              _ != null || _.onclick !== null || (_.onclick = _)));
      else if (
        _ !== 4 &&
        (_ === 27 && _(_.type) && ((_ = _.stateNode), (_ = null)),
        (_ = _.child),
        _ !== null)
      )
        for (_(_, _, _), _ = _.sibling; _ !== null;)
          (_(_, _, _), (_ = _.sibling));
    }
    function _(_, _, _) {
      var _ = _.tag;
      if (_ === 5 || _ === 6)
        ((_ = _.stateNode), _ ? _.insertBefore(_, _) : _.appendChild(_));
      else if (
        _ !== 4 &&
        (_ === 27 && _(_.type) && (_ = _.stateNode), (_ = _.child), _ !== null)
      )
        for (_(_, _, _), _ = _.sibling; _ !== null;)
          (_(_, _, _), (_ = _.sibling));
    }
    function _(_) {
      var _ = _.stateNode,
        _ = _.memoizedProps;
      try {
        for (var _ = _.type, _ = _.attributes; _.length;)
          _.removeAttributeNode(_[0]);
        (_(_, _, _), (_[_] = _), (_[_] = _));
      } catch (_) {
        _(_, _.return, _);
      }
    }
    var _ = !1,
      _ = !1,
      _ = !1,
      _ = typeof WeakSet == `function` ? WeakSet : Set,
      _ = null;
    function _(_, _) {
      if (((_ = _.containerInfo), (_ = _), (_ = _(_)), _(_))) {
        if (`selectionStart` in _)
          var _ = {
            start: _.selectionStart,
            end: _.selectionEnd,
          };
        else
          _: {
            _ = ((_ = _.ownerDocument) && _.defaultView) || window;
            var _ = _.getSelection && _.getSelection();
            if (_ && _.rangeCount !== 0) {
              _ = _.anchorNode;
              var _ = _.anchorOffset,
                _ = _.focusNode;
              _ = _.focusOffset;
              try {
                (_.nodeType, _.nodeType);
              } catch {
                _ = null;
                break _;
              }
              var _ = 0,
                _ = -1,
                _ = -1,
                _ = 0,
                _ = 0,
                _ = _,
                _ = null;
              _: for (;;) {
                for (
                  var _;
                  _ !== _ || (_ !== 0 && _.nodeType !== 3) || (_ = _ + _),
                    _ !== _ || (_ !== 0 && _.nodeType !== 3) || (_ = _ + _),
                    _.nodeType === 3 && (_ += _.nodeValue.length),
                    (_ = _.firstChild) !== null;
                )
                  ((_ = _), (_ = _));
                for (;;) {
                  if (_ === _) break _;
                  if (
                    (_ === _ && ++_ === _ && (_ = _),
                    _ === _ && ++_ === _ && (_ = _),
                    (_ = _.nextSibling) !== null)
                  )
                    break;
                  ((_ = _), (_ = _.parentNode));
                }
                _ = _;
              }
              _ =
                _ === -1 || _ === -1
                  ? null
                  : {
                      start: _,
                      end: _,
                    };
            } else _ = null;
          }
        _ ||= {
          start: 0,
          end: 0,
        };
      } else _ = null;
      for (
        _ = {
          focusedElem: _,
          selectionRange: _,
        },
          _ = !1,
          _ = _;
        _ !== null;
      )
        if (((_ = _), (_ = _.child), _.subtreeFlags & 1028 && _ !== null))
          ((_.return = _), (_ = _));
        else
          for (; _ !== null;) {
            switch (((_ = _), (_ = _.alternate), (_ = _.flags), _.tag)) {
              case 0:
                if (
                  _ & 4 &&
                  ((_ = _.updateQueue),
                  (_ = _ === null ? null : _.events),
                  _ !== null)
                )
                  for (_ = 0; _ < _.length; _++)
                    ((_ = _[_]), (_.ref.impl = _.nextImpl));
                break;
              case 11:
              case 15:
                break;
              case 1:
                if (_ & 1024 && _ !== null) {
                  ((_ = void 0),
                    (_ = _),
                    (_ = _.memoizedProps),
                    (_ = _.memoizedState),
                    (_ = _.stateNode));
                  try {
                    var _ = _(_.type, _);
                    ((_ = _.getSnapshotBeforeUpdate(_, _)),
                      (_.__reactInternalSnapshotBeforeUpdate = _));
                  } catch (_) {
                    _(_, _.return, _);
                  }
                }
                break;
              case 3:
                if (_ & 1024) {
                  if (
                    ((_ = _.stateNode.containerInfo), (_ = _.nodeType), _ === 9)
                  )
                    _(_);
                  else if (_ === 1)
                    switch (_.nodeName) {
                      case `HEAD`:
                      case `HTML`:
                      case `BODY`:
                        _(_);
                        break;
                      default:
                        _.textContent = ``;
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
                if (_ & 1024) throw Error(_(163));
            }
            if (((_ = _.sibling), _ !== null)) {
              ((_.return = _.return), (_ = _));
              break;
            }
            _ = _.return;
          }
    }
    function _(_, _, _) {
      var _ = _.flags;
      switch (_.tag) {
        case 0:
        case 11:
        case 15:
          (_(_, _), _ & 4 && _(5, _));
          break;
        case 1:
          if ((_(_, _), _ & 4)) {
            if (((_ = _.stateNode), _ === null))
              try {
                _.componentDidMount();
              } catch (_) {
                _(_, _.return, _);
              }
            else {
              var _ = _(_.type, _.memoizedProps);
              _ = _.memoizedState;
              try {
                _.componentDidUpdate(
                  _,
                  _,
                  _.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (_) {
                _(_, _.return, _);
              }
            }
          }
          (_ & 64 && _(_), _ & 512 && _(_, _.return));
          break;
        case 3:
          if ((_(_, _), _ & 64 && ((_ = _.updateQueue), _ !== null))) {
            if (((_ = null), _.child !== null))
              switch (_.child.tag) {
                case 27:
                case 5:
                  _ = _.child.stateNode;
                  break;
                case 1:
                  _ = _.child.stateNode;
              }
            try {
              _(_, _);
            } catch (_) {
              _(_, _.return, _);
            }
          }
          break;
        case 27:
          _ === null && _ & 4 && _(_);
        case 26:
        case 5:
          (_(_, _), _ === null && _ & 4 && _(_), _ & 512 && _(_, _.return));
          break;
        case 12:
          _(_, _);
          break;
        case 31:
          (_(_, _), _ & 4 && _(_, _));
          break;
        case 13:
          (_(_, _),
            _ & 4 && _(_, _),
            _ & 64 &&
              ((_ = _.memoizedState),
              _ !== null &&
                ((_ = _.dehydrated),
                _ !== null && ((_ = _.bind(null, _)), _(_, _)))));
          break;
        case 22:
          if (((_ = _.memoizedState !== null || _), !_)) {
            ((_ = (_ !== null && _.memoizedState !== null) || _), (_ = _));
            var _ = _;
            ((_ = _),
              (_ = _) && !_ ? _(_, _, !!(_.subtreeFlags & 8772)) : _(_, _),
              (_ = _),
              (_ = _));
          }
          break;
        case 30:
          break;
        default:
          _(_, _);
      }
    }
    function _(_) {
      var _ = _.alternate;
      (_ !== null && ((_.alternate = null), _(_)),
        (_.child = null),
        (_.deletions = null),
        (_.sibling = null),
        _.tag === 5 && ((_ = _.stateNode), _ !== null && _(_)),
        (_.stateNode = null),
        (_.return = null),
        (_.dependencies = null),
        (_.memoizedProps = null),
        (_.memoizedState = null),
        (_.pendingProps = null),
        (_.stateNode = null),
        (_.updateQueue = null));
    }
    var _ = null,
      _ = !1;
    function _(_, _, _) {
      for (_ = _.child; _ !== null;) (_(_, _, _), (_ = _.sibling));
    }
    function _(_, _, _) {
      if (_ && typeof _.onCommitFiberUnmount == `function`)
        try {
          _.onCommitFiberUnmount(_, _);
        } catch {}
      switch (_.tag) {
        case 26:
          (_ || _(_, _),
            _(_, _, _),
            _.memoizedState
              ? _.memoizedState.count--
              : _.stateNode &&
                ((_ = _.stateNode), _.parentNode.removeChild(_)));
          break;
        case 27:
          _ || _(_, _);
          var _ = _,
            _ = _;
          (_(_.type) && ((_ = _.stateNode), (_ = !1)),
            _(_, _, _),
            _(_.stateNode),
            (_ = _),
            (_ = _));
          break;
        case 5:
          _ || _(_, _);
        case 6:
          if (
            ((_ = _),
            (_ = _),
            (_ = null),
            _(_, _, _),
            (_ = _),
            (_ = _),
            _ !== null)
          ) {
            if (_)
              try {
                (_.nodeType === 9
                  ? _.body
                  : _.nodeName === `HTML`
                    ? _.ownerDocument.body
                    : _
                ).removeChild(_.stateNode);
              } catch (_) {
                _(_, _, _);
              }
            else
              try {
                _.removeChild(_.stateNode);
              } catch (_) {
                _(_, _, _);
              }
          }
          break;
        case 18:
          _ !== null &&
            (_
              ? ((_ = _),
                _(
                  _.nodeType === 9
                    ? _.body
                    : _.nodeName === `HTML`
                      ? _.ownerDocument.body
                      : _,
                  _.stateNode,
                ),
                _(_))
              : _(_, _.stateNode));
          break;
        case 4:
          ((_ = _),
            (_ = _),
            (_ = _.stateNode.containerInfo),
            (_ = !0),
            _(_, _, _),
            (_ = _),
            (_ = _));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (_(2, _, _), _ || _(4, _, _), _(_, _, _));
          break;
        case 1:
          (_ ||
            (_(_, _),
            (_ = _.stateNode),
            typeof _.componentWillUnmount == `function` && _(_, _, _)),
            _(_, _, _));
          break;
        case 21:
          _(_, _, _);
          break;
        case 22:
          ((_ = (_ = _) || _.memoizedState !== null), _(_, _, _), (_ = _));
          break;
        default:
          _(_, _, _);
      }
    }
    function _(_, _) {
      if (
        _.memoizedState === null &&
        ((_ = _.alternate), _ !== null && ((_ = _.memoizedState), _ !== null))
      ) {
        _ = _.dehydrated;
        try {
          _(_);
        } catch (_) {
          _(_, _.return, _);
        }
      }
    }
    function _(_, _) {
      if (
        _.memoizedState === null &&
        ((_ = _.alternate),
        _ !== null &&
          ((_ = _.memoizedState),
          _ !== null && ((_ = _.dehydrated), _ !== null)))
      )
        try {
          _(_);
        } catch (_) {
          _(_, _.return, _);
        }
    }
    function _(_) {
      switch (_.tag) {
        case 31:
        case 13:
        case 19:
          var _ = _.stateNode;
          return (_ === null && (_ = _.stateNode = new _()), _);
        case 22:
          return (
            (_ = _.stateNode),
            (_ = _._retryCache),
            _ === null && (_ = _._retryCache = new _()),
            _
          );
        default:
          throw Error(_(435, _.tag));
      }
    }
    function _(_, _) {
      var _ = _(_);
      _.forEach(function (_) {
        if (!_.has(_)) {
          _.add(_);
          var _ = _.bind(null, _, _);
          _.then(_, _);
        }
      });
    }
    function _(_, _) {
      var _ = _.deletions;
      if (_ !== null)
        for (var _ = 0; _ < _.length; _++) {
          var _ = _[_],
            _ = _,
            _ = _,
            _ = _;
          _: for (; _ !== null;) {
            switch (_.tag) {
              case 27:
                if (_(_.type)) {
                  ((_ = _.stateNode), (_ = !1));
                  break _;
                }
                break;
              case 5:
                ((_ = _.stateNode), (_ = !1));
                break _;
              case 3:
              case 4:
                ((_ = _.stateNode.containerInfo), (_ = !0));
                break _;
            }
            _ = _.return;
          }
          if (_ === null) throw Error(_(160));
          (_(_, _, _),
            (_ = null),
            (_ = !1),
            (_ = _.alternate),
            _ !== null && (_.return = null),
            (_.return = null));
        }
      if (_.subtreeFlags & 13886)
        for (_ = _.child; _ !== null;) (_(_, _), (_ = _.sibling));
    }
    var _ = null;
    function _(_, _) {
      var _ = _.alternate,
        _ = _.flags;
      switch (_.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (_(_, _),
            _(_),
            _ & 4 && (_(3, _, _.return), _(3, _), _(5, _, _.return)));
          break;
        case 1:
          (_(_, _),
            _(_),
            _ & 512 && (_ || _ === null || _(_, _.return)),
            _ & 64 &&
              _ &&
              ((_ = _.updateQueue),
              _ !== null &&
                ((_ = _.callbacks),
                _ !== null &&
                  ((_ = _.shared.hiddenCallbacks),
                  (_.shared.hiddenCallbacks = _ === null ? _ : _.concat(_))))));
          break;
        case 26:
          var _ = _;
          if (
            (_(_, _),
            _(_),
            _ & 512 && (_ || _ === null || _(_, _.return)),
            _ & 4)
          ) {
            var _ = _ === null ? null : _.memoizedState;
            if (((_ = _.memoizedState), _ === null)) {
              if (_ === null) {
                if (_.stateNode === null) {
                  _: {
                    ((_ = _.type),
                      (_ = _.memoizedProps),
                      (_ = _.ownerDocument || _));
                    _: switch (_) {
                      case `title`:
                        ((_ = _.getElementsByTagName(`title`)[0]),
                          (!_ ||
                            _[_] ||
                            _[_] ||
                            _.namespaceURI === `http://www.w3.org/2000/svg` ||
                            _.hasAttribute(`itemprop`)) &&
                            ((_ = _.createElement(_)),
                            _.head.insertBefore(
                              _,
                              _.querySelector(`head > title`),
                            )),
                          _(_, _, _),
                          (_[_] = _),
                          _(_),
                          (_ = _));
                        break _;
                      case `link`:
                        var _ = _(`link`, `href`, _).get(_ + (_.href || ``));
                        if (_) {
                          for (var _ = 0; _ < _.length; _++)
                            if (
                              ((_ = _[_]),
                              _.getAttribute(`href`) ===
                                (_.href == null || _.href === ``
                                  ? null
                                  : _.href) &&
                                _.getAttribute(`rel`) ===
                                  (_.rel == null ? null : _.rel) &&
                                _.getAttribute(`title`) ===
                                  (_.title == null ? null : _.title) &&
                                _.getAttribute(`crossorigin`) ===
                                  (_.crossOrigin == null
                                    ? null
                                    : _.crossOrigin))
                            ) {
                              _.splice(_, 1);
                              break _;
                            }
                        }
                        ((_ = _.createElement(_)),
                          _(_, _, _),
                          _.head.appendChild(_));
                        break;
                      case `meta`:
                        if (
                          (_ = _(`meta`, `content`, _).get(
                            _ + (_.content || ``),
                          ))
                        ) {
                          for (_ = 0; _ < _.length; _++)
                            if (
                              ((_ = _[_]),
                              _.getAttribute(`content`) ===
                                (_.content == null ? null : `` + _.content) &&
                                _.getAttribute(`name`) ===
                                  (_.name == null ? null : _.name) &&
                                _.getAttribute(`property`) ===
                                  (_.property == null ? null : _.property) &&
                                _.getAttribute(`http-equiv`) ===
                                  (_.httpEquiv == null ? null : _.httpEquiv) &&
                                _.getAttribute(`charset`) ===
                                  (_.charSet == null ? null : _.charSet))
                            ) {
                              _.splice(_, 1);
                              break _;
                            }
                        }
                        ((_ = _.createElement(_)),
                          _(_, _, _),
                          _.head.appendChild(_));
                        break;
                      default:
                        throw Error(_(468, _));
                    }
                    ((_[_] = _), _(_), (_ = _));
                  }
                  _.stateNode = _;
                } else _(_, _.type, _.stateNode);
              } else _.stateNode = _(_, _, _.memoizedProps);
            } else
              _ === _
                ? _ === null &&
                  _.stateNode !== null &&
                  _(_, _.memoizedProps, _.memoizedProps)
                : (_ === null
                    ? _.stateNode !== null &&
                      ((_ = _.stateNode), _.parentNode.removeChild(_))
                    : _.count--,
                  _ === null
                    ? _(_, _.type, _.stateNode)
                    : _(_, _, _.memoizedProps));
          }
          break;
        case 27:
          (_(_, _),
            _(_),
            _ & 512 && (_ || _ === null || _(_, _.return)),
            _ !== null && _ & 4 && _(_, _.memoizedProps, _.memoizedProps));
          break;
        case 5:
          if (
            (_(_, _),
            _(_),
            _ & 512 && (_ || _ === null || _(_, _.return)),
            _.flags & 32)
          ) {
            _ = _.stateNode;
            try {
              _(_, ``);
            } catch (_) {
              _(_, _.return, _);
            }
          }
          (_ & 4 &&
            _.stateNode != null &&
            ((_ = _.memoizedProps), _(_, _, _ === null ? _ : _.memoizedProps)),
            _ & 1024 && (_ = !0));
          break;
        case 6:
          if ((_(_, _), _(_), _ & 4)) {
            if (_.stateNode === null) throw Error(_(162));
            ((_ = _.memoizedProps), (_ = _.stateNode));
            try {
              _.nodeValue = _;
            } catch (_) {
              _(_, _.return, _);
            }
          }
          break;
        case 3:
          if (
            ((_ = null),
            (_ = _),
            (_ = _(_.containerInfo)),
            _(_, _),
            (_ = _),
            _(_),
            _ & 4 && _ !== null && _.memoizedState.isDehydrated)
          )
            try {
              _(_.containerInfo);
            } catch (_) {
              _(_, _.return, _);
            }
          _ && ((_ = !1), _(_));
          break;
        case 4:
          ((_ = _), (_ = _(_.stateNode.containerInfo)), _(_, _), _(_), (_ = _));
          break;
        case 12:
          (_(_, _), _(_));
          break;
        case 31:
          (_(_, _),
            _(_),
            _ & 4 &&
              ((_ = _.updateQueue),
              _ !== null && ((_.updateQueue = null), _(_, _))));
          break;
        case 13:
          (_(_, _),
            _(_),
            _.child.flags & 8192 &&
              (_.memoizedState !== null) !=
                (_ !== null && _.memoizedState !== null) &&
              (_ = _()),
            _ & 4 &&
              ((_ = _.updateQueue),
              _ !== null && ((_.updateQueue = null), _(_, _))));
          break;
        case 22:
          _ = _.memoizedState !== null;
          var _ = _ !== null && _.memoizedState !== null,
            _ = _,
            _ = _;
          if (
            ((_ = _ || _),
            (_ = _ || _),
            _(_, _),
            (_ = _),
            (_ = _),
            _(_),
            _ & 8192)
          )
            _: for (
              _ = _.stateNode,
                _._visibility = _ ? _._visibility & -2 : _._visibility | 1,
                _ && (_ === null || _ || _ || _ || _(_)),
                _ = null,
                _ = _;
              ;
            ) {
              if (_.tag === 5 || _.tag === 26) {
                if (_ === null) {
                  _ = _ = _;
                  try {
                    if (((_ = _.stateNode), _))
                      ((_ = _.style),
                        typeof _.setProperty == `function`
                          ? _.setProperty(`display`, `none`, `important`)
                          : (_.display = `none`));
                    else {
                      _ = _.stateNode;
                      var _ = _.memoizedProps.style,
                        _ =
                          _ != null && _.hasOwnProperty(`display`)
                            ? _.display
                            : null;
                      _.style.display =
                        _ == null || typeof _ == `boolean`
                          ? ``
                          : (`` + _).trim();
                    }
                  } catch (_) {
                    _(_, _.return, _);
                  }
                }
              } else if (_.tag === 6) {
                if (_ === null) {
                  _ = _;
                  try {
                    _.stateNode.nodeValue = _ ? `` : _.memoizedProps;
                  } catch (_) {
                    _(_, _.return, _);
                  }
                }
              } else if (_.tag === 18) {
                if (_ === null) {
                  _ = _;
                  try {
                    var _ = _.stateNode;
                    _ ? _(_, !0) : _(_.stateNode, !1);
                  } catch (_) {
                    _(_, _.return, _);
                  }
                }
              } else if (
                ((_.tag !== 22 && _.tag !== 23) ||
                  _.memoizedState === null ||
                  _ === _) &&
                _.child !== null
              ) {
                ((_.child.return = _), (_ = _.child));
                continue;
              }
              if (_ === _) break _;
              for (; _.sibling === null;) {
                if (_.return === null || _.return === _) break _;
                (_ === _ && (_ = null), (_ = _.return));
              }
              (_ === _ && (_ = null),
                (_.sibling.return = _.return),
                (_ = _.sibling));
            }
          _ & 4 &&
            ((_ = _.updateQueue),
            _ !== null &&
              ((_ = _.retryQueue),
              _ !== null && ((_.retryQueue = null), _(_, _))));
          break;
        case 19:
          (_(_, _),
            _(_),
            _ & 4 &&
              ((_ = _.updateQueue),
              _ !== null && ((_.updateQueue = null), _(_, _))));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          (_(_, _), _(_));
      }
    }
    function _(_) {
      var _ = _.flags;
      if (_ & 2) {
        try {
          for (var _, _ = _.return; _ !== null;) {
            if (_(_)) {
              _ = _;
              break;
            }
            _ = _.return;
          }
          if (_ == null) throw Error(_(160));
          switch (_.tag) {
            case 27:
              var _ = _.stateNode;
              _(_, _(_), _);
              break;
            case 5:
              var _ = _.stateNode;
              (_.flags & 32 && (_(_, ``), (_.flags &= -33)), _(_, _(_), _));
              break;
            case 3:
            case 4:
              var _ = _.stateNode.containerInfo;
              _(_, _(_), _);
              break;
            default:
              throw Error(_(161));
          }
        } catch (_) {
          _(_, _.return, _);
        }
        _.flags &= -3;
      }
      _ & 4096 && (_.flags &= -4097);
    }
    function _(_) {
      if (_.subtreeFlags & 1024)
        for (_ = _.child; _ !== null;) {
          var _ = _;
          (_(_),
            _.tag === 5 && _.flags & 1024 && _.stateNode.reset(),
            (_ = _.sibling));
        }
    }
    function _(_, _) {
      if (_.subtreeFlags & 8772)
        for (_ = _.child; _ !== null;) (_(_, _.alternate, _), (_ = _.sibling));
    }
    function _(_) {
      for (_ = _.child; _ !== null;) {
        var _ = _;
        switch (_.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (_(4, _, _.return), _(_));
            break;
          case 1:
            _(_, _.return);
            var _ = _.stateNode;
            (typeof _.componentWillUnmount == `function` && _(_, _.return, _),
              _(_));
            break;
          case 27:
            _(_.stateNode);
          case 26:
          case 5:
            (_(_, _.return), _(_));
            break;
          case 22:
            _.memoizedState === null && _(_);
            break;
          case 30:
            _(_);
            break;
          default:
            _(_);
        }
        _ = _.sibling;
      }
    }
    function _(_, _, _) {
      for (_ &&= !!(_.subtreeFlags & 8772), _ = _.child; _ !== null;) {
        var _ = _.alternate,
          _ = _,
          _ = _,
          _ = _.flags;
        switch (_.tag) {
          case 0:
          case 11:
          case 15:
            (_(_, _, _), _(4, _));
            break;
          case 1:
            if (
              (_(_, _, _),
              (_ = _),
              (_ = _.stateNode),
              typeof _.componentDidMount == `function`)
            )
              try {
                _.componentDidMount();
              } catch (_) {
                _(_, _.return, _);
              }
            if (((_ = _), (_ = _.updateQueue), _ !== null)) {
              var _ = _.stateNode;
              try {
                var _ = _.shared.hiddenCallbacks;
                if (_ !== null)
                  for (
                    _.shared.hiddenCallbacks = null, _ = 0;
                    _ < _.length;
                    _++
                  )
                    _(_[_], _);
              } catch (_) {
                _(_, _.return, _);
              }
            }
            (_ && _ & 64 && _(_), _(_, _.return));
            break;
          case 27:
            _(_);
          case 26:
          case 5:
            (_(_, _, _), _ && _ === null && _ & 4 && _(_), _(_, _.return));
            break;
          case 12:
            _(_, _, _);
            break;
          case 31:
            (_(_, _, _), _ && _ & 4 && _(_, _));
            break;
          case 13:
            (_(_, _, _), _ && _ & 4 && _(_, _));
            break;
          case 22:
            (_.memoizedState === null && _(_, _, _), _(_, _.return));
            break;
          case 30:
            break;
          default:
            _(_, _, _);
        }
        _ = _.sibling;
      }
    }
    function _(_, _) {
      var _ = null;
      (_ !== null &&
        _.memoizedState !== null &&
        _.memoizedState.cachePool !== null &&
        (_ = _.memoizedState.cachePool.pool),
        (_ = null),
        _.memoizedState !== null &&
          _.memoizedState.cachePool !== null &&
          (_ = _.memoizedState.cachePool.pool),
        _ !== _ && (_ != null && _.refCount++, _ != null && _(_)));
    }
    function _(_, _) {
      ((_ = null),
        _.alternate !== null && (_ = _.alternate.memoizedState.cache),
        (_ = _.memoizedState.cache),
        _ !== _ && (_.refCount++, _ != null && _(_)));
    }
    function _(_, _, _, _) {
      if (_.subtreeFlags & 10256)
        for (_ = _.child; _ !== null;) (_(_, _, _, _), (_ = _.sibling));
    }
    function _(_, _, _, _) {
      var _ = _.flags;
      switch (_.tag) {
        case 0:
        case 11:
        case 15:
          (_(_, _, _, _), _ & 2048 && _(9, _));
          break;
        case 1:
          _(_, _, _, _);
          break;
        case 3:
          (_(_, _, _, _),
            _ & 2048 &&
              ((_ = null),
              _.alternate !== null && (_ = _.alternate.memoizedState.cache),
              (_ = _.memoizedState.cache),
              _ !== _ && (_.refCount++, _ != null && _(_))));
          break;
        case 12:
          if (_ & 2048) {
            (_(_, _, _, _), (_ = _.stateNode));
            try {
              var _ = _.memoizedProps,
                _ = _._,
                _ = _.onPostCommit;
              typeof _ == `function` &&
                _(
                  _,
                  _.alternate === null ? `mount` : `update`,
                  _.passiveEffectDuration,
                  -0,
                );
            } catch (_) {
              _(_, _.return, _);
            }
          } else _(_, _, _, _);
          break;
        case 31:
          _(_, _, _, _);
          break;
        case 13:
          _(_, _, _, _);
          break;
        case 23:
          break;
        case 22:
          ((_ = _.stateNode),
            (_ = _.alternate),
            _.memoizedState === null
              ? _._visibility & 2
                ? _(_, _, _, _)
                : ((_._visibility |= 2),
                  _(_, _, _, _, !!(_.subtreeFlags & 10256) || !1))
              : _._visibility & 2
                ? _(_, _, _, _)
                : _(_, _),
            _ & 2048 && _(_, _));
          break;
        case 24:
          (_(_, _, _, _), _ & 2048 && _(_.alternate, _));
          break;
        default:
          _(_, _, _, _);
      }
    }
    function _(_, _, _, _, _) {
      for (_ &&= !!(_.subtreeFlags & 10256) || !1, _ = _.child; _ !== null;) {
        var _ = _,
          _ = _,
          _ = _,
          _ = _,
          _ = _.flags;
        switch (_.tag) {
          case 0:
          case 11:
          case 15:
            (_(_, _, _, _, _), _(8, _));
            break;
          case 23:
            break;
          case 22:
            var _ = _.stateNode;
            (_.memoizedState === null
              ? ((_._visibility |= 2), _(_, _, _, _, _))
              : _._visibility & 2
                ? _(_, _, _, _, _)
                : _(_, _),
              _ && _ & 2048 && _(_.alternate, _));
            break;
          case 24:
            (_(_, _, _, _, _), _ && _ & 2048 && _(_.alternate, _));
            break;
          default:
            _(_, _, _, _, _);
        }
        _ = _.sibling;
      }
    }
    function _(_, _) {
      if (_.subtreeFlags & 10256)
        for (_ = _.child; _ !== null;) {
          var _ = _,
            _ = _,
            _ = _.flags;
          switch (_.tag) {
            case 22:
              (_(_, _), _ & 2048 && _(_.alternate, _));
              break;
            case 24:
              (_(_, _), _ & 2048 && _(_.alternate, _));
              break;
            default:
              _(_, _);
          }
          _ = _.sibling;
        }
    }
    var _ = 8192;
    function _(_, _, _) {
      if (_.subtreeFlags & _)
        for (_ = _.child; _ !== null;) (_(_, _, _), (_ = _.sibling));
    }
    function _(_, _, _) {
      switch (_.tag) {
        case 26:
          (_(_, _, _),
            _.flags & _ &&
              _.memoizedState !== null &&
              _(_, _, _.memoizedState, _.memoizedProps));
          break;
        case 5:
          _(_, _, _);
          break;
        case 3:
        case 4:
          var _ = _;
          ((_ = _(_.stateNode.containerInfo)), _(_, _, _), (_ = _));
          break;
        case 22:
          _.memoizedState === null &&
            ((_ = _.alternate),
            _ !== null && _.memoizedState !== null
              ? ((_ = _), (_ = 16777216), _(_, _, _), (_ = _))
              : _(_, _, _));
          break;
        default:
          _(_, _, _);
      }
    }
    function _(_) {
      var _ = _.alternate;
      if (_ !== null && ((_ = _.child), _ !== null)) {
        _.child = null;
        do ((_ = _.sibling), (_.sibling = null), (_ = _));
        while (_ !== null);
      }
    }
    function _(_) {
      var _ = _.deletions;
      if (_.flags & 16) {
        if (_ !== null)
          for (var _ = 0; _ < _.length; _++) {
            var _ = _[_];
            ((_ = _), _(_, _));
          }
        _(_);
      }
      if (_.subtreeFlags & 10256)
        for (_ = _.child; _ !== null;) (_(_), (_ = _.sibling));
    }
    function _(_) {
      switch (_.tag) {
        case 0:
        case 11:
        case 15:
          (_(_), _.flags & 2048 && _(9, _, _.return));
          break;
        case 3:
          _(_);
          break;
        case 12:
          _(_);
          break;
        case 22:
          var _ = _.stateNode;
          _.memoizedState !== null &&
          _._visibility & 2 &&
          (_.return === null || _.return.tag !== 13)
            ? ((_._visibility &= -3), _(_))
            : _(_);
          break;
        default:
          _(_);
      }
    }
    function _(_) {
      var _ = _.deletions;
      if (_.flags & 16) {
        if (_ !== null)
          for (var _ = 0; _ < _.length; _++) {
            var _ = _[_];
            ((_ = _), _(_, _));
          }
        _(_);
      }
      for (_ = _.child; _ !== null;) {
        switch (((_ = _), _.tag)) {
          case 0:
          case 11:
          case 15:
            (_(8, _, _.return), _(_));
            break;
          case 22:
            ((_ = _.stateNode),
              _._visibility & 2 && ((_._visibility &= -3), _(_)));
            break;
          default:
            _(_);
        }
        _ = _.sibling;
      }
    }
    function _(_, _) {
      for (; _ !== null;) {
        var _ = _;
        switch (_.tag) {
          case 0:
          case 11:
          case 15:
            _(8, _, _);
            break;
          case 23:
          case 22:
            if (
              _.memoizedState !== null &&
              _.memoizedState.cachePool !== null
            ) {
              var _ = _.memoizedState.cachePool.pool;
              _ != null && _.refCount++;
            }
            break;
          case 24:
            _(_.memoizedState.cache);
        }
        if (((_ = _.child), _ !== null)) ((_.return = _), (_ = _));
        else
          _: for (_ = _; _ !== null;) {
            _ = _;
            var _ = _.sibling,
              _ = _.return;
            if ((_(_), _ === _)) {
              _ = null;
              break _;
            }
            if (_ !== null) {
              ((_.return = _), (_ = _));
              break _;
            }
            _ = _;
          }
      }
    }
    var _ = {
        getCacheForType: function (_) {
          var _ = _(_),
            _ = _.data.get(_);
          return (_ === void 0 && ((_ = _()), _.data.set(_, _)), _);
        },
        cacheSignal: function () {
          return _(_).controller.signal;
        },
      },
      _ = typeof WeakMap == `function` ? WeakMap : Map,
      _ = 0,
      _ = null,
      _ = null,
      _ = 0,
      _ = 0,
      _ = null,
      _ = !1,
      _ = !1,
      _ = !1,
      _ = 0,
      _ = 0,
      _ = 0,
      _ = 0,
      _ = 0,
      _ = 0,
      _ = 0,
      _ = null,
      _ = null,
      _ = !1,
      _ = 0,
      _ = 0,
      _ = 1 / 0,
      _ = null,
      _ = null,
      _ = 0,
      _ = null,
      _ = null,
      _ = 0,
      _ = 0,
      _ = null,
      _ = null,
      _ = 0,
      _ = null;
    function _() {
      return _ & 2 && _ !== 0 ? _ & -_ : _._ === null ? _() : _();
    }
    function _() {
      if (_ === 0) {
        if (!(_ & 536870912) || _) {
          var _ = _;
          ((_ <<= 1), !(_ & 3932160) && (_ = 262144), (_ = _));
        } else _ = 536870912;
      }
      return ((_ = _.current), _ !== null && (_.flags |= 32), _);
    }
    function _(_, _, _) {
      (((_ === _ && (_ === 2 || _ === 9)) || _.cancelPendingCommit !== null) &&
        (_(_, 0), _(_, _, _, !1)),
        _(_, _),
        (_ & 2 && _ === _) ||
          (_ === _ && (!(_ & 2) && (_ |= _), _ === 4 && _(_, _, _, !1)), _(_)));
    }
    function _(_, _, _) {
      if (_ & 6) throw Error(_(327));
      var _ = (!_ && !(_ & 127) && (_ & _.expiredLanes) === 0) || _(_, _),
        _ = _ ? _(_, _) : _(_, _, !0),
        _ = _;
      do {
        if (_ === 0) {
          _ && !_ && _(_, _, 0, !1);
          break;
        }
        if (((_ = _.current.alternate), _ && !_(_)))
          ((_ = _(_, _, !1)), (_ = !1));
        else {
          if (_ === 2) {
            if (((_ = _), _.errorRecoveryDisabledLanes & _)) var _ = 0;
            else
              ((_ = _.pendingLanes & -536870913),
                (_ = _ === 0 ? (_ & 536870912 ? 536870912 : 0) : _));
            if (_ !== 0) {
              _ = _;
              _: {
                var _ = _;
                _ = _;
                var _ = _.current.memoizedState.isDehydrated;
                if ((_ && (_(_, _).flags |= 256), (_ = _(_, _, !1)), _ !== 2)) {
                  if (_ && !_) {
                    ((_.errorRecoveryDisabledLanes |= _), (_ |= _), (_ = 4));
                    break _;
                  }
                  ((_ = _),
                    (_ = _),
                    _ !== null && (_ === null ? (_ = _) : _.push.apply(_, _)));
                }
                _ = _;
              }
              if (((_ = !1), _ !== 2)) continue;
            }
          }
          if (_ === 1) {
            (_(_, 0), _(_, _, 0, !0));
            break;
          }
          _: {
            switch (((_ = _), (_ = _), _)) {
              case 0:
              case 1:
                throw Error(_(345));
              case 4:
                if ((_ & 4194048) !== _) break;
              case 6:
                _(_, _, _, !_);
                break _;
              case 2:
                _ = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(_(329));
            }
            if ((_ & 62914560) === _ && ((_ = _ + 300 - _()), 10 < _)) {
              if ((_(_, _, _, !_), _(_, 0, !0) !== 0)) break _;
              ((_ = _),
                (_.timeoutHandle = _(
                  _.bind(
                    null,
                    _,
                    _,
                    _,
                    _,
                    _,
                    _,
                    _,
                    _,
                    _,
                    _,
                    _,
                    `Throttled`,
                    -0,
                    0,
                  ),
                  _,
                )));
              break _;
            }
            _(_, _, _, _, _, _, _, _, _, _, _, null, -0, 0);
          }
          break;
        }
      } while (1);
      _(_);
    }
    function _(_, _, _, _, _, _, _, _, _, _, _, _, _, _) {
      if (
        ((_.timeoutHandle = -1),
        (_ = _.subtreeFlags),
        _ & 8192 || (_ & 16785408) == 16785408)
      ) {
        ((_ = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: _,
        }),
          _(_, _, _));
        var _ =
          (_ & 62914560) === _ ? _ - _() : (_ & 4194048) === _ ? _ - _() : 0;
        if (((_ = _(_, _)), _ !== null)) {
          ((_ = _),
            (_.cancelPendingCommit = _(
              _.bind(null, _, _, _, _, _, _, _, _, _, _, _, null, _, _),
            )),
            _(_, _, _, !_));
          return;
        }
      }
      _(_, _, _, _, _, _, _, _, _);
    }
    function _(_) {
      for (var _ = _; ;) {
        var _ = _.tag;
        if (
          (_ === 0 || _ === 11 || _ === 15) &&
          _.flags & 16384 &&
          ((_ = _.updateQueue), _ !== null && ((_ = _.stores), _ !== null))
        )
          for (var _ = 0; _ < _.length; _++) {
            var _ = _[_],
              _ = _.getSnapshot;
            _ = _.value;
            try {
              if (!_(_(), _)) return !1;
            } catch {
              return !1;
            }
          }
        if (((_ = _.child), _.subtreeFlags & 16384 && _ !== null))
          ((_.return = _), (_ = _));
        else {
          if (_ === _) break;
          for (; _.sibling === null;) {
            if (_.return === null || _.return === _) return !0;
            _ = _.return;
          }
          ((_.sibling.return = _.return), (_ = _.sibling));
        }
      }
      return !0;
    }
    function _(_, _, _, _) {
      ((_ &= ~_),
        (_ &= ~_),
        (_.suspendedLanes |= _),
        (_.pingedLanes &= ~_),
        _ && (_.warmLanes |= _),
        (_ = _.expirationTimes));
      for (var _ = _; 0 < _;) {
        var _ = 31 - _(_),
          _ = 1 << _;
        ((_[_] = -1), (_ &= ~_));
      }
      _ !== 0 && _(_, _, _);
    }
    function _() {
      return _ & 6 ? !0 : (_(0, !1), !1);
    }
    function _() {
      if (_ !== null) {
        if (_ === 0) var _ = _.return;
        else ((_ = _), (_ = _ = null), _(_), (_ = null), (_ = 0), (_ = _));
        for (; _ !== null;) (_(_.alternate, _), (_ = _.return));
        _ = null;
      }
    }
    function _(_, _) {
      var _ = _.timeoutHandle;
      (_ !== -1 && ((_.timeoutHandle = -1), _(_)),
        (_ = _.cancelPendingCommit),
        _ !== null && ((_.cancelPendingCommit = null), _()),
        (_ = 0),
        _(),
        (_ = _),
        (_ = _ = _(_.current, null)),
        (_ = _),
        (_ = 0),
        (_ = null),
        (_ = !1),
        (_ = _(_, _)),
        (_ = !1),
        (_ = _ = _ = _ = _ = _ = 0),
        (_ = _ = null),
        (_ = !1),
        _ & 8 && (_ |= _ & 32));
      var _ = _.entangledLanes;
      if (_ !== 0)
        for (_ = _.entanglements, _ &= _; 0 < _;) {
          var _ = 31 - _(_),
            _ = 1 << _;
          ((_ |= _[_]), (_ &= ~_));
        }
      return ((_ = _), _(), _);
    }
    function _(_, _) {
      ((_ = null),
        (_._ = _),
        _ === _ || _ === _
          ? ((_ = _()), (_ = 3))
          : _ === _
            ? ((_ = _()), (_ = 4))
            : (_ =
                _ === _
                  ? 8
                  : typeof _ == `object` && _ && typeof _.then == `function`
                    ? 6
                    : 1),
        (_ = _),
        _ === null && ((_ = 1), _(_, _(_, _.current))));
    }
    function _() {
      var _ = _.current;
      return _ === null
        ? !0
        : (_ & 4194048) === _
          ? _ === null
          : (_ & 62914560) === _ || _ & 536870912
            ? _ === _
            : !1;
    }
    function _() {
      var _ = _._;
      return ((_._ = _), _ === null ? _ : _);
    }
    function _() {
      var _ = _._;
      return ((_._ = _), _);
    }
    function _() {
      ((_ = 4),
        _ || ((_ & 4194048) !== _ && _.current !== null) || (_ = !0),
        (!(_ & 134217727) && !(_ & 134217727)) || _ === null || _(_, _, _, !1));
    }
    function _(_, _, _) {
      var _ = _;
      _ |= 2;
      var _ = _(),
        _ = _();
      ((_ !== _ || _ !== _) && ((_ = null), _(_, _)), (_ = !1));
      var _ = _;
      _: do
        try {
          if (_ !== 0 && _ !== null) {
            var _ = _,
              _ = _;
            switch (_) {
              case 8:
                (_(), (_ = 6));
                break _;
              case 3:
              case 2:
              case 9:
              case 6:
                _.current === null && (_ = !0);
                var _ = _;
                if (((_ = 0), (_ = null), _(_, _, _, _), _ && _)) {
                  _ = 0;
                  break _;
                }
                break;
              default:
                ((_ = _), (_ = 0), (_ = null), _(_, _, _, _));
            }
          }
          (_(), (_ = _));
          break;
        } catch (_) {
          _(_, _);
        }
      while (1);
      return (
        _ && _.shellSuspendCounter++,
        (_ = _ = null),
        (_ = _),
        (_._ = _),
        (_._ = _),
        _ === null && ((_ = null), (_ = 0), _()),
        _
      );
    }
    function _() {
      for (; _ !== null;) _(_);
    }
    function _(_, _) {
      var _ = _;
      _ |= 2;
      var _ = _(),
        _ = _();
      _ !== _ || _ !== _
        ? ((_ = null), (_ = _() + 500), _(_, _))
        : (_ = _(_, _));
      _: do
        try {
          if (_ !== 0 && _ !== null) {
            _ = _;
            var _ = _;
            _: switch (_) {
              case 1:
                ((_ = 0), (_ = null), _(_, _, _, 1));
                break;
              case 2:
              case 9:
                if (_(_)) {
                  ((_ = 0), (_ = null), _(_));
                  break;
                }
                ((_ = function () {
                  ((_ !== 2 && _ !== 9) || _ !== _ || (_ = 7), _(_));
                }),
                  _.then(_, _));
                break _;
              case 3:
                _ = 7;
                break _;
              case 4:
                _ = 5;
                break _;
              case 7:
                _(_)
                  ? ((_ = 0), (_ = null), _(_))
                  : ((_ = 0), (_ = null), _(_, _, _, 7));
                break;
              case 5:
                var _ = null;
                switch (_.tag) {
                  case 26:
                    _ = _.memoizedState;
                  case 5:
                  case 27:
                    var _ = _;
                    if (_ ? _(_) : _.stateNode.complete) {
                      ((_ = 0), (_ = null));
                      var _ = _.sibling;
                      if (_ !== null) _ = _;
                      else {
                        var _ = _.return;
                        _ === null ? (_ = null) : ((_ = _), _(_));
                      }
                      break _;
                    }
                }
                ((_ = 0), (_ = null), _(_, _, _, 5));
                break;
              case 6:
                ((_ = 0), (_ = null), _(_, _, _, 6));
                break;
              case 8:
                (_(), (_ = 6));
                break _;
              default:
                throw Error(_(462));
            }
          }
          _();
          break;
        } catch (_) {
          _(_, _);
        }
      while (1);
      return (
        (_ = _ = null),
        (_._ = _),
        (_._ = _),
        (_ = _),
        _ === null ? ((_ = null), (_ = 0), _(), _) : 0
      );
    }
    function _() {
      for (; _ !== null && !_();) _(_);
    }
    function _(_) {
      var _ = _(_.alternate, _, _);
      ((_.memoizedProps = _.pendingProps), _ === null ? _(_) : (_ = _));
    }
    function _(_) {
      var _ = _,
        _ = _.alternate;
      switch (_.tag) {
        case 15:
        case 0:
          _ = _(_, _, _.pendingProps, _.type, void 0, _);
          break;
        case 11:
          _ = _(_, _, _.pendingProps, _.type.render, _.ref, _);
          break;
        case 5:
          _(_);
        default:
          (_(_, _), (_ = _ = _(_, _)), (_ = _(_, _, _)));
      }
      ((_.memoizedProps = _.pendingProps), _ === null ? _(_) : (_ = _));
    }
    function _(_, _, _, _) {
      ((_ = _ = null), _(_), (_ = null), (_ = 0));
      var _ = _.return;
      try {
        if (_(_, _, _, _, _)) {
          ((_ = 1), _(_, _(_, _.current)), (_ = null));
          return;
        }
      } catch (_) {
        if (_ !== null) throw ((_ = _), _);
        ((_ = 1), _(_, _(_, _.current)), (_ = null));
        return;
      }
      _.flags & 32768
        ? (_ || _ === 1
            ? (_ = !0)
            : _ || _ & 536870912
              ? (_ = !1)
              : ((_ = _ = !0),
                (_ === 2 || _ === 9 || _ === 3 || _ === 6) &&
                  ((_ = _.current),
                  _ !== null && _.tag === 13 && (_.flags |= 16384))),
          _(_, _))
        : _(_);
    }
    function _(_) {
      var _ = _;
      do {
        if (_.flags & 32768) {
          _(_, _);
          return;
        }
        _ = _.return;
        var _ = _(_.alternate, _, _);
        if (_ !== null) {
          _ = _;
          return;
        }
        if (((_ = _.sibling), _ !== null)) {
          _ = _;
          return;
        }
        _ = _ = _;
      } while (_ !== null);
      _ === 0 && (_ = 5);
    }
    function _(_, _) {
      do {
        var _ = _(_.alternate, _);
        if (_ !== null) {
          ((_.flags &= 32767), (_ = _));
          return;
        }
        if (
          ((_ = _.return),
          _ !== null &&
            ((_.flags |= 32768), (_.subtreeFlags = 0), (_.deletions = null)),
          !_ && ((_ = _.sibling), _ !== null))
        ) {
          _ = _;
          return;
        }
        _ = _ = _;
      } while (_ !== null);
      ((_ = 6), (_ = null));
    }
    function _(_, _, _, _, _, _, _, _, _) {
      _.cancelPendingCommit = null;
      do _();
      while (_ !== 0);
      if (_ & 6) throw Error(_(327));
      if (_ !== null) {
        if (_ === _.current) throw Error(_(177));
        if (
          ((_ = _.lanes | _.childLanes),
          (_ |= _),
          _(_, _, _, _, _, _),
          _ === _ && ((_ = _ = null), (_ = 0)),
          (_ = _),
          (_ = _),
          (_ = _),
          (_ = _),
          (_ = _),
          (_ = _),
          _.subtreeFlags & 10256 || _.flags & 10256
            ? ((_.callbackNode = null),
              (_.callbackPriority = 0),
              _(_, function () {
                return (_(), null);
              }))
            : ((_.callbackNode = null), (_.callbackPriority = 0)),
          (_ = !!(_.flags & 13878)),
          _.subtreeFlags & 13878 || _)
        ) {
          ((_ = _._), (_._ = null), (_ = _._), (_._ = 2), (_ = _), (_ |= 4));
          try {
            _(_, _, _);
          } finally {
            ((_ = _), (_._ = _), (_._ = _));
          }
        }
        ((_ = 1), _(), _(), _());
      }
    }
    function _() {
      if (_ === 1) {
        _ = 0;
        var _ = _,
          _ = _,
          _ = !!(_.flags & 13878);
        if (_.subtreeFlags & 13878 || _) {
          ((_ = _._), (_._ = null));
          var _ = _._;
          _._ = 2;
          var _ = _;
          _ |= 4;
          try {
            _(_, _);
            var _ = _,
              _ = _(_.containerInfo),
              _ = _.focusedElem,
              _ = _.selectionRange;
            if (
              _ !== _ &&
              _ &&
              _.ownerDocument &&
              _(_.ownerDocument.documentElement, _)
            ) {
              if (_ !== null && _(_)) {
                var _ = _.start,
                  _ = _.end;
                if ((_ === void 0 && (_ = _), `selectionStart` in _))
                  ((_.selectionStart = _),
                    (_.selectionEnd = Math.min(_, _.value.length)));
                else {
                  var _ = _.ownerDocument || document,
                    _ = (_ && _.defaultView) || window;
                  if (_.getSelection) {
                    var _ = _.getSelection(),
                      _ = _.textContent.length,
                      _ = Math.min(_.start, _),
                      _ = _.end === void 0 ? _ : Math.min(_.end, _);
                    !_.extend && _ > _ && ((_ = _), (_ = _), (_ = _));
                    var _ = _(_, _),
                      _ = _(_, _);
                    if (
                      _ &&
                      _ &&
                      (_.rangeCount !== 1 ||
                        _.anchorNode !== _.node ||
                        _.anchorOffset !== _.offset ||
                        _.focusNode !== _.node ||
                        _.focusOffset !== _.offset)
                    ) {
                      var _ = _.createRange();
                      (_.setStart(_.node, _.offset),
                        _.removeAllRanges(),
                        _ > _
                          ? (_.addRange(_), _.extend(_.node, _.offset))
                          : (_.setEnd(_.node, _.offset), _.addRange(_)));
                    }
                  }
                }
              }
              for (_ = [], _ = _; (_ = _.parentNode);)
                _.nodeType === 1 &&
                  _.push({
                    element: _,
                    left: _.scrollLeft,
                    top: _.scrollTop,
                  });
              for (
                typeof _.focus == `function` && _.focus(), _ = 0;
                _ < _.length;
                _++
              ) {
                var _ = _[_];
                ((_.element.scrollLeft = _.left),
                  (_.element.scrollTop = _.top));
              }
            }
            ((_ = !!_), (_ = _ = null));
          } finally {
            ((_ = _), (_._ = _), (_._ = _));
          }
        }
        ((_.current = _), (_ = 2));
      }
    }
    function _() {
      if (_ === 2) {
        _ = 0;
        var _ = _,
          _ = _,
          _ = !!(_.flags & 8772);
        if (_.subtreeFlags & 8772 || _) {
          ((_ = _._), (_._ = null));
          var _ = _._;
          _._ = 2;
          var _ = _;
          _ |= 4;
          try {
            _(_, _.alternate, _);
          } finally {
            ((_ = _), (_._ = _), (_._ = _));
          }
        }
        _ = 3;
      }
    }
    function _() {
      if (_ === 4 || _ === 3) {
        ((_ = 0), _());
        var _ = _,
          _ = _,
          _ = _,
          _ = _;
        _.subtreeFlags & 10256 || _.flags & 10256
          ? (_ = 5)
          : ((_ = 0), (_ = _ = null), _(_, _.pendingLanes));
        var _ = _.pendingLanes;
        if (
          (_ === 0 && (_ = null),
          _(_),
          (_ = _.stateNode),
          _ && typeof _.onCommitFiberRoot == `function`)
        )
          try {
            _.onCommitFiberRoot(_, _, void 0, (_.current.flags & 128) == 128);
          } catch {}
        if (_ !== null) {
          ((_ = _._), (_ = _._), (_._ = 2), (_._ = null));
          try {
            for (var _ = _.onRecoverableError, _ = 0; _ < _.length; _++) {
              var _ = _[_];
              _(_.value, {
                componentStack: _.stack,
              });
            }
          } finally {
            ((_._ = _), (_._ = _));
          }
        }
        (_ & 3 && _(),
          _(_),
          (_ = _.pendingLanes),
          _ & 261930 && _ & 42 ? (_ === _ ? _++ : ((_ = 0), (_ = _))) : (_ = 0),
          _(0, !1));
      }
    }
    function _(_, _) {
      (_.pooledCacheLanes &= _) === 0 &&
        ((_ = _.pooledCache), _ != null && ((_.pooledCache = null), _(_)));
    }
    function _() {
      return (_(), _(), _(), _());
    }
    function _() {
      if (_ !== 5) return !1;
      var _ = _,
        _ = _;
      _ = 0;
      var _ = _(_),
        _ = _._,
        _ = _._;
      try {
        ((_._ = 32 > _ ? 32 : _), (_._ = null), (_ = _), (_ = null));
        var _ = _,
          _ = _;
        if (((_ = 0), (_ = _ = null), (_ = 0), _ & 6)) throw Error(_(331));
        var _ = _;
        if (
          ((_ |= 4),
          _(_.current),
          _(_, _.current, _, _),
          (_ = _),
          _(0, !1),
          _ && typeof _.onPostCommitFiberRoot == `function`)
        )
          try {
            _.onPostCommitFiberRoot(_, _);
          } catch {}
        return !0;
      } finally {
        ((_._ = _), (_._ = _), _(_, _));
      }
    }
    function _(_, _, _) {
      ((_ = _(_, _)),
        (_ = _(_.stateNode, _, 2)),
        (_ = _(_, _, 2)),
        _ !== null && (_(_, 2), _(_)));
    }
    function _(_, _, _) {
      if (_.tag === 3) _(_, _, _);
      else
        for (; _ !== null;) {
          if (_.tag === 3) {
            _(_, _, _);
            break;
          }
          if (_.tag === 1) {
            var _ = _.stateNode;
            if (
              typeof _.type.getDerivedStateFromError == `function` ||
              (typeof _.componentDidCatch == `function` &&
                (_ === null || !_.has(_)))
            ) {
              ((_ = _(_, _)),
                (_ = _(2)),
                (_ = _(_, _, 2)),
                _ !== null && (_(_, _, _, _), _(_, 2), _(_)));
              break;
            }
          }
          _ = _.return;
        }
    }
    function _(_, _, _) {
      var _ = _.pingCache;
      if (_ === null) {
        _ = _.pingCache = new _();
        var _ = new Set();
        _.set(_, _);
      } else ((_ = _.get(_)), _ === void 0 && ((_ = new Set()), _.set(_, _)));
      _.has(_) ||
        ((_ = !0), _.add(_), (_ = _.bind(null, _, _, _)), _.then(_, _));
    }
    function _(_, _, _) {
      var _ = _.pingCache;
      (_ !== null && _.delete(_),
        (_.pingedLanes |= _.suspendedLanes & _),
        (_.warmLanes &= ~_),
        _ === _ &&
          (_ & _) === _ &&
          (_ === 4 || (_ === 3 && (_ & 62914560) === _ && 300 > _() - _)
            ? !(_ & 2) && _(_, 0)
            : (_ |= _),
          _ === _ && (_ = 0)),
        _(_));
    }
    function _(_, _) {
      (_ === 0 && (_ = _()), (_ = _(_, _)), _ !== null && (_(_, _), _(_)));
    }
    function _(_) {
      var _ = _.memoizedState,
        _ = 0;
      (_ !== null && (_ = _.retryLane), _(_, _));
    }
    function _(_, _) {
      var _ = 0;
      switch (_.tag) {
        case 31:
        case 13:
          var _ = _.stateNode,
            _ = _.memoizedState;
          _ !== null && (_ = _.retryLane);
          break;
        case 19:
          _ = _.stateNode;
          break;
        case 22:
          _ = _.stateNode._retryCache;
          break;
        default:
          throw Error(_(314));
      }
      (_ !== null && _.delete(_), _(_, _));
    }
    function _(_, _) {
      return _(_, _);
    }
    var _ = null,
      _ = null,
      _ = !1,
      _ = !1,
      _ = !1,
      _ = 0;
    function _(_) {
      (_ !== _ &&
        _.next === null &&
        (_ === null ? (_ = _ = _) : (_ = _.next = _)),
        (_ = !0),
        _ || ((_ = !0), _()));
    }
    function _(_, _) {
      if (!_ && _) {
        _ = !0;
        do
          for (var _ = !1, _ = _; _ !== null;) {
            if (!_) {
              if (_ !== 0) {
                var _ = _.pendingLanes;
                if (_ === 0) var _ = 0;
                else {
                  var _ = _.suspendedLanes,
                    _ = _.pingedLanes;
                  ((_ = (1 << (31 - _(42 | _) + 1)) - 1),
                    (_ &= _ & ~(_ & ~_)),
                    (_ = _ & 201326741 ? (_ & 201326741) | 1 : _ ? _ | 2 : 0));
                }
                _ !== 0 && ((_ = !0), _(_, _));
              } else
                ((_ = _),
                  (_ = _(
                    _,
                    _ === _ ? _ : 0,
                    _.cancelPendingCommit !== null || _.timeoutHandle !== -1,
                  )),
                  !(_ & 3) || _(_, _) || ((_ = !0), _(_, _)));
            }
            _ = _.next;
          }
        while (_);
        _ = !1;
      }
    }
    function _() {
      _();
    }
    function _() {
      _ = _ = !1;
      var _ = 0;
      _ !== 0 && _() && (_ = _);
      for (var _ = _(), _ = null, _ = _; _ !== null;) {
        var _ = _.next,
          _ = _(_, _);
        (_ === 0
          ? ((_.next = null),
            _ === null ? (_ = _) : (_.next = _),
            _ === null && (_ = _))
          : ((_ = _), (_ !== 0 || _ & 3) && (_ = !0)),
          (_ = _));
      }
      ((_ !== 0 && _ !== 5) || _(_, !1), _ !== 0 && (_ = 0));
    }
    function _(_, _) {
      for (
        var _ = _.suspendedLanes,
          _ = _.pingedLanes,
          _ = _.expirationTimes,
          _ = _.pendingLanes & -62914561;
        0 < _;
      ) {
        var _ = 31 - _(_),
          _ = 1 << _,
          _ = _[_];
        (_ === -1
          ? ((_ & _) === 0 || (_ & _) !== 0) && (_[_] = _(_, _))
          : _ <= _ && (_.expiredLanes |= _),
          (_ &= ~_));
      }
      if (
        ((_ = _),
        (_ = _),
        (_ = _(
          _,
          _ === _ ? _ : 0,
          _.cancelPendingCommit !== null || _.timeoutHandle !== -1,
        )),
        (_ = _.callbackNode),
        _ === 0 ||
          (_ === _ && (_ === 2 || _ === 9)) ||
          _.cancelPendingCommit !== null)
      )
        return (
          _ !== null && _ !== null && _(_),
          (_.callbackNode = null),
          (_.callbackPriority = 0)
        );
      if (!(_ & 3) || _(_, _)) {
        if (((_ = _ & -_), _ === _.callbackPriority)) return _;
        switch ((_ !== null && _(_), _(_))) {
          case 2:
          case 8:
            _ = _;
            break;
          case 32:
            _ = _;
            break;
          case 268435456:
            _ = _;
            break;
          default:
            _ = _;
        }
        return (
          (_ = _.bind(null, _)),
          (_ = _(_, _)),
          (_.callbackPriority = _),
          (_.callbackNode = _),
          _
        );
      }
      return (
        _ !== null && _ !== null && _(_),
        (_.callbackPriority = 2),
        (_.callbackNode = null),
        2
      );
    }
    function _(_, _) {
      if (_ !== 0 && _ !== 5)
        return ((_.callbackNode = null), (_.callbackPriority = 0), null);
      var _ = _.callbackNode;
      if (_() && _.callbackNode !== _) return null;
      var _ = _;
      return (
        (_ = _(
          _,
          _ === _ ? _ : 0,
          _.cancelPendingCommit !== null || _.timeoutHandle !== -1,
        )),
        _ === 0
          ? null
          : (_(_, _, _),
            _(_, _()),
            _.callbackNode != null && _.callbackNode === _
              ? _.bind(null, _)
              : null)
      );
    }
    function _(_, _) {
      if (_()) return null;
      _(_, _, !0);
    }
    function _() {
      _(function () {
        _ & 6 ? _(_, _) : _();
      });
    }
    function _() {
      if (_ === 0) {
        var _ = _;
        (_ === 0 && ((_ = _), (_ <<= 1), !(_ & 261888) && (_ = 256)), (_ = _));
      }
      return _;
    }
    function _(_) {
      return _ == null || typeof _ == `symbol` || typeof _ == `boolean`
        ? null
        : typeof _ == `function`
          ? _
          : _(`` + _);
    }
    function _(_, _) {
      var _ = _.ownerDocument.createElement(`input`);
      return (
        (_.name = _.name),
        (_.value = _.value),
        _._ && _.setAttribute(`form`, _._),
        _.parentNode.insertBefore(_, _),
        (_ = new FormData(_)),
        _.parentNode.removeChild(_),
        _
      );
    }
    function _(_, _, _, _, _) {
      if (_ === `submit` && _ && _.stateNode === _) {
        var _ = _((_[_] || null).action),
          _ = _.submitter;
        _ &&
          ((_ = (_ = _[_] || null)
            ? _(_.formAction)
            : _.getAttribute(`formAction`)),
          _ !== null && ((_ = _), (_ = null)));
        var _ = new _(`action`, `action`, null, _, _);
        _.push({
          event: _,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (_.defaultPrevented) {
                  if (_ !== 0) {
                    var _ = _ ? _(_, _) : new FormData(_);
                    _(
                      _,
                      {
                        pending: !0,
                        data: _,
                        method: _.method,
                        action: _,
                      },
                      null,
                      _,
                    );
                  }
                } else
                  typeof _ == `function` &&
                    (_.preventDefault(),
                    (_ = _ ? _(_, _) : new FormData(_)),
                    _(
                      _,
                      {
                        pending: !0,
                        data: _,
                        method: _.method,
                        action: _,
                      },
                      _,
                      _,
                    ));
              },
              currentTarget: _,
            },
          ],
        });
      }
    }
    for (var _ = 0; _ < _.length; _++) {
      var _ = _[_];
      _(_.toLowerCase(), `on` + (_[0].toUpperCase() + _.slice(1)));
    }
    (_(_, `onAnimationEnd`),
      _(_, `onAnimationIteration`),
      _(_, `onAnimationStart`),
      _(`dblclick`, `onDoubleClick`),
      _(`focusin`, `onFocus`),
      _(`focusout`, `onBlur`),
      _(_, `onTransitionRun`),
      _(_, `onTransitionStart`),
      _(_, `onTransitionCancel`),
      _(_, `onTransitionEnd`),
      _(`onMouseEnter`, [`mouseout`, `mouseover`]),
      _(`onMouseLeave`, [`mouseout`, `mouseover`]),
      _(`onPointerEnter`, [`pointerout`, `pointerover`]),
      _(`onPointerLeave`, [`pointerout`, `pointerover`]),
      _(
        `onChange`,
        `change click focusin focusout input keydown keyup selectionchange`.split(
          ` `,
        ),
      ),
      _(
        `onSelect`,
        `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(
          ` `,
        ),
      ),
      _(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]),
      _(
        `onCompositionEnd`,
        `compositionend focusout keydown keypress keyup mousedown`.split(` `),
      ),
      _(
        `onCompositionStart`,
        `compositionstart focusout keydown keypress keyup mousedown`.split(` `),
      ),
      _(
        `onCompositionUpdate`,
        `compositionupdate focusout keydown keypress keyup mousedown`.split(
          ` `,
        ),
      ));
    var _ =
        `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(
          ` `,
        ),
      _ = new Set(
        `beforetoggle cancel close invalid load scroll scrollend toggle`
          .split(` `)
          .concat(_),
      );
    function _(_, _) {
      _ = !!(_ & 4);
      for (var _ = 0; _ < _.length; _++) {
        var _ = _[_],
          _ = _.event;
        _ = _.listeners;
        _: {
          var _ = void 0;
          if (_)
            for (var _ = _.length - 1; 0 <= _; _--) {
              var _ = _[_],
                _ = _.instance,
                _ = _.currentTarget;
              if (((_ = _.listener), _ !== _ && _.isPropagationStopped()))
                break _;
              ((_ = _), (_.currentTarget = _));
              try {
                _(_);
              } catch (_) {
                _(_);
              }
              ((_.currentTarget = null), (_ = _));
            }
          else
            for (_ = 0; _ < _.length; _++) {
              if (
                ((_ = _[_]),
                (_ = _.instance),
                (_ = _.currentTarget),
                (_ = _.listener),
                _ !== _ && _.isPropagationStopped())
              )
                break _;
              ((_ = _), (_.currentTarget = _));
              try {
                _(_);
              } catch (_) {
                _(_);
              }
              ((_.currentTarget = null), (_ = _));
            }
        }
      }
    }
    function _(_, _) {
      var _ = _[_];
      _ === void 0 && (_ = _[_] = new Set());
      var _ = _ + `__bubble`;
      _.has(_) || (_(_, _, 2, !1), _.add(_));
    }
    function _(_, _, _) {
      var _ = 0;
      (_ && (_ |= 4), _(_, _, _, _));
    }
    var _ = `_reactListening` + Math.random().toString(36).slice(2);
    function _(_) {
      if (!_[_]) {
        ((_[_] = !0),
          _.forEach(function (_) {
            _ !== `selectionchange` && (_.has(_) || _(_, !1, _), _(_, !0, _));
          }));
        var _ = _.nodeType === 9 ? _ : _.ownerDocument;
        _ === null || _[_] || ((_[_] = !0), _(`selectionchange`, !1, _));
      }
    }
    function _(_, _, _, _) {
      switch (_(_)) {
        case 2:
          var _ = _;
          break;
        case 8:
          _ = _;
          break;
        default:
          _ = _;
      }
      ((_ = _.bind(null, _, _, _)),
        (_ = void 0),
        !_ ||
          (_ !== `touchstart` && _ !== `touchmove` && _ !== `wheel`) ||
          (_ = !0),
        _
          ? _ === void 0
            ? _.addEventListener(_, _, !0)
            : _.addEventListener(_, _, {
                capture: !0,
                passive: _,
              })
          : _ === void 0
            ? _.addEventListener(_, _, !1)
            : _.addEventListener(_, _, {
                passive: _,
              }));
    }
    function _(_, _, _, _, _) {
      var _ = _;
      if (!(_ & 1) && !(_ & 2) && _ !== null)
        _: for (;;) {
          if (_ === null) return;
          var _ = _.tag;
          if (_ === 3 || _ === 4) {
            var _ = _.stateNode.containerInfo;
            if (_ === _) break;
            if (_ === 4)
              for (_ = _.return; _ !== null;) {
                var _ = _.tag;
                if ((_ === 3 || _ === 4) && _.stateNode.containerInfo === _)
                  return;
                _ = _.return;
              }
            for (; _ !== null;) {
              if (((_ = _(_)), _ === null)) return;
              if (((_ = _.tag), _ === 5 || _ === 6 || _ === 26 || _ === 27)) {
                _ = _ = _;
                continue _;
              }
              _ = _.parentNode;
            }
          }
          _ = _.return;
        }
      _(function () {
        var _ = _,
          _ = _(_),
          _ = [];
        _: {
          var _ = _.get(_);
          if (_ !== void 0) {
            var _ = _,
              _ = _;
            switch (_) {
              case `keypress`:
                if (_(_) === 0) break _;
              case `keydown`:
              case `keyup`:
                _ = _;
                break;
              case `focusin`:
                ((_ = `focus`), (_ = _));
                break;
              case `focusout`:
                ((_ = `blur`), (_ = _));
                break;
              case `beforeblur`:
              case `afterblur`:
                _ = _;
                break;
              case `click`:
                if (_.button === 2) break _;
              case `auxclick`:
              case `dblclick`:
              case `mousedown`:
              case `mousemove`:
              case `mouseup`:
              case `mouseout`:
              case `mouseover`:
              case `contextmenu`:
                _ = _;
                break;
              case `drag`:
              case `dragend`:
              case `dragenter`:
              case `dragexit`:
              case `dragleave`:
              case `dragover`:
              case `dragstart`:
              case `drop`:
                _ = _;
                break;
              case `touchcancel`:
              case `touchend`:
              case `touchmove`:
              case `touchstart`:
                _ = _;
                break;
              case _:
              case _:
              case _:
                _ = _;
                break;
              case _:
                _ = _;
                break;
              case `scroll`:
              case `scrollend`:
                _ = _;
                break;
              case `wheel`:
                _ = _;
                break;
              case `copy`:
              case `cut`:
              case `paste`:
                _ = _;
                break;
              case `gotpointercapture`:
              case `lostpointercapture`:
              case `pointercancel`:
              case `pointerdown`:
              case `pointermove`:
              case `pointerout`:
              case `pointerover`:
              case `pointerup`:
                _ = _;
                break;
              case `toggle`:
              case `beforetoggle`:
                _ = _;
            }
            var _ = !!(_ & 4),
              _ = !_ && (_ === `scroll` || _ === `scrollend`),
              _ = _ ? (_ === null ? null : _ + `Capture`) : _;
            _ = [];
            for (var _ = _, _; _ !== null;) {
              var _ = _;
              if (
                ((_ = _.stateNode),
                (_ = _.tag),
                (_ !== 5 && _ !== 26 && _ !== 27) ||
                  _ === null ||
                  _ === null ||
                  ((_ = _(_, _)), _ != null && _.push(_(_, _, _))),
                _)
              )
                break;
              _ = _.return;
            }
            0 < _.length &&
              ((_ = new _(_, _, null, _, _)),
              _.push({
                event: _,
                listeners: _,
              }));
          }
        }
        if (!(_ & 7)) {
          _: {
            if (
              ((_ = _ === `mouseover` || _ === `pointerover`),
              (_ = _ === `mouseout` || _ === `pointerout`),
              _ &&
                _ !== _ &&
                (_ = _.relatedTarget || _.fromElement) &&
                (_(_) || _[_]))
            )
              break _;
            if (
              (_ || _) &&
              ((_ =
                _.window === _
                  ? _
                  : (_ = _.ownerDocument)
                    ? _.defaultView || _.parentWindow
                    : window),
              _
                ? ((_ = _.relatedTarget || _.toElement),
                  (_ = _),
                  (_ = _ ? _(_) : null),
                  _ !== null &&
                    ((_ = _(_)),
                    (_ = _.tag),
                    _ !== _ || (_ !== 5 && _ !== 27 && _ !== 6)) &&
                    (_ = null))
                : ((_ = null), (_ = _)),
              _ !== _)
            ) {
              if (
                ((_ = _),
                (_ = `onMouseLeave`),
                (_ = `onMouseEnter`),
                (_ = `mouse`),
                (_ === `pointerout` || _ === `pointerover`) &&
                  ((_ = _),
                  (_ = `onPointerLeave`),
                  (_ = `onPointerEnter`),
                  (_ = `pointer`)),
                (_ = _ == null ? _ : _(_)),
                (_ = _ == null ? _ : _(_)),
                (_ = new _(_, _ + `leave`, _, _, _)),
                (_.target = _),
                (_.relatedTarget = _),
                (_ = null),
                _(_) === _ &&
                  ((_ = new _(_, _ + `enter`, _, _, _)),
                  (_.target = _),
                  (_.relatedTarget = _),
                  (_ = _)),
                (_ = _),
                _ && _)
              )
                _: {
                  for (_ = _, _ = _, _ = _, _ = 0, _ = _; _; _ = _(_)) _++;
                  _ = 0;
                  for (var _ = _; _; _ = _(_)) _++;
                  for (; 0 < _ - _;) ((_ = _(_)), _--);
                  for (; 0 < _ - _;) ((_ = _(_)), _--);
                  for (; _--;) {
                    if (_ === _ || (_ !== null && _ === _.alternate)) {
                      _ = _;
                      break _;
                    }
                    ((_ = _(_)), (_ = _(_)));
                  }
                  _ = null;
                }
              else _ = null;
              (_ !== null && _(_, _, _, _, !1),
                _ !== null && _ !== null && _(_, _, _, _, !0));
            }
          }
          _: {
            if (
              ((_ = _ ? _(_) : window),
              (_ = _.nodeName && _.nodeName.toLowerCase()),
              _ === `select` || (_ === `input` && _.type === `file`))
            )
              var _ = _;
            else if (_(_)) {
              if (_) _ = _;
              else {
                _ = _;
                var _ = _;
              }
            } else
              ((_ = _.nodeName),
                !_ ||
                _.toLowerCase() !== `input` ||
                (_.type !== `checkbox` && _.type !== `radio`)
                  ? _ && _(_.elementType) && (_ = _)
                  : (_ = _));
            if ((_ &&= _(_, _))) {
              _(_, _, _, _);
              break _;
            }
            (_ && _(_, _, _),
              _ === `focusout` &&
                _ &&
                _.type === `number` &&
                _.memoizedProps.value != null &&
                _(_, `number`, _.value));
          }
          switch (((_ = _ ? _(_) : window), _)) {
            case `focusin`:
              (_(_) || _.contentEditable === `true`) &&
                ((_ = _), (_ = _), (_ = null));
              break;
            case `focusout`:
              _ = _ = _ = null;
              break;
            case `mousedown`:
              _ = !0;
              break;
            case `contextmenu`:
            case `mouseup`:
            case `dragend`:
              ((_ = !1), _(_, _, _));
              break;
            case `selectionchange`:
              if (_) break;
            case `keydown`:
            case `keyup`:
              _(_, _, _);
          }
          var _;
          if (_)
            _: {
              switch (_) {
                case `compositionstart`:
                  var _ = `onCompositionStart`;
                  break _;
                case `compositionend`:
                  _ = `onCompositionEnd`;
                  break _;
                case `compositionupdate`:
                  _ = `onCompositionUpdate`;
                  break _;
              }
              _ = void 0;
            }
          else
            _
              ? _(_, _) && (_ = `onCompositionEnd`)
              : _ === `keydown` &&
                _.keyCode === 229 &&
                (_ = `onCompositionStart`);
          (_ &&
            (_ &&
              _.locale !== `ko` &&
              (_ || _ !== `onCompositionStart`
                ? _ === `onCompositionEnd` && _ && (_ = _())
                : ((_ = _),
                  (_ = `value` in _ ? _.value : _.textContent),
                  (_ = !0))),
            (_ = _(_, _)),
            0 < _.length &&
              ((_ = new _(_, _, null, _, _)),
              _.push({
                event: _,
                listeners: _,
              }),
              _ ? (_.data = _) : ((_ = _(_)), _ !== null && (_.data = _)))),
            (_ = _ ? _(_, _) : _(_, _)) &&
              ((_ = _(_, `onBeforeInput`)),
              0 < _.length &&
                ((_ = new _(`onBeforeInput`, `beforeinput`, null, _, _)),
                _.push({
                  event: _,
                  listeners: _,
                }),
                (_.data = _))),
            _(_, _, _, _, _));
        }
        _(_, _);
      });
    }
    function _(_, _, _) {
      return {
        instance: _,
        listener: _,
        currentTarget: _,
      };
    }
    function _(_, _) {
      for (var _ = _ + `Capture`, _ = []; _ !== null;) {
        var _ = _,
          _ = _.stateNode;
        if (
          ((_ = _.tag),
          (_ !== 5 && _ !== 26 && _ !== 27) ||
            _ === null ||
            ((_ = _(_, _)),
            _ != null && _.unshift(_(_, _, _)),
            (_ = _(_, _)),
            _ != null && _.push(_(_, _, _))),
          _.tag === 3)
        )
          return _;
        _ = _.return;
      }
      return [];
    }
    function _(_) {
      if (_ === null) return null;
      do _ = _.return;
      while (_ && _.tag !== 5 && _.tag !== 27);
      return _ || null;
    }
    function _(_, _, _, _, _) {
      for (var _ = _._reactName, _ = []; _ !== null && _ !== _;) {
        var _ = _,
          _ = _.alternate,
          _ = _.stateNode;
        if (((_ = _.tag), _ !== null && _ === _)) break;
        ((_ !== 5 && _ !== 26 && _ !== 27) ||
          _ === null ||
          ((_ = _),
          _
            ? ((_ = _(_, _)), _ != null && _.unshift(_(_, _, _)))
            : _ || ((_ = _(_, _)), _ != null && _.push(_(_, _, _)))),
          (_ = _.return));
      }
      _.length !== 0 &&
        _.push({
          event: _,
          listeners: _,
        });
    }
    var _ = /\r\n?/g,
      _ = /\u0000|\uFFFD/g;
    function _(_) {
      return (typeof _ == `string` ? _ : `` + _)
        .replace(
          _,
          `
`,
        )
        .replace(_, ``);
    }
    function _(_, _) {
      return ((_ = _(_)), _(_) === _);
    }
    function _(_, _, _, _, _, _) {
      switch (_) {
        case `children`:
          typeof _ == `string`
            ? _ === `body` || (_ === `textarea` && _ === ``) || _(_, _)
            : (typeof _ == `number` || typeof _ == `bigint`) &&
              _ !== `body` &&
              _(_, `` + _);
          break;
        case `className`:
          _(_, `class`, _);
          break;
        case `tabIndex`:
          _(_, `tabindex`, _);
          break;
        case `dir`:
        case `role`:
        case `viewBox`:
        case `width`:
        case `height`:
          _(_, _, _);
          break;
        case `style`:
          _(_, _, _);
          break;
        case `data`:
          if (_ !== `object`) {
            _(_, `data`, _);
            break;
          }
        case `src`:
        case `href`:
          if (
            (_ === `` && (_ !== `a` || _ !== `href`)) ||
            _ == null ||
            typeof _ == `function` ||
            typeof _ == `symbol` ||
            typeof _ == `boolean`
          ) {
            _.removeAttribute(_);
            break;
          }
          ((_ = _(`` + _)), _.setAttribute(_, _));
          break;
        case `action`:
        case `formAction`:
          if (typeof _ == `function`) {
            _.setAttribute(
              _,
              `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`,
            );
            break;
          }
          if (
            (typeof _ == `function` &&
              (_ === `formAction`
                ? (_ !== `input` && _(_, _, `name`, _.name, _, null),
                  _(_, _, `formEncType`, _.formEncType, _, null),
                  _(_, _, `formMethod`, _.formMethod, _, null),
                  _(_, _, `formTarget`, _.formTarget, _, null))
                : (_(_, _, `encType`, _.encType, _, null),
                  _(_, _, `method`, _.method, _, null),
                  _(_, _, `target`, _.target, _, null))),
            _ == null || typeof _ == `symbol` || typeof _ == `boolean`)
          ) {
            _.removeAttribute(_);
            break;
          }
          ((_ = _(`` + _)), _.setAttribute(_, _));
          break;
        case `onClick`:
          _ != null && (_.onclick = _);
          break;
        case `onScroll`:
          _ != null && _(`scroll`, _);
          break;
        case `onScrollEnd`:
          _ != null && _(`scrollend`, _);
          break;
        case `dangerouslySetInnerHTML`:
          if (_ != null) {
            if (typeof _ != `object` || !(`__html` in _)) throw Error(_(61));
            if (((_ = _.__html), _ != null)) {
              if (_.children != null) throw Error(_(60));
              _.innerHTML = _;
            }
          }
          break;
        case `multiple`:
          _.multiple = _ && typeof _ != `function` && typeof _ != `symbol`;
          break;
        case `muted`:
          _.muted = _ && typeof _ != `function` && typeof _ != `symbol`;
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
            _ == null ||
            typeof _ == `function` ||
            typeof _ == `boolean` ||
            typeof _ == `symbol`
          ) {
            _.removeAttribute(`xlink:href`);
            break;
          }
          ((_ = _(`` + _)),
            _.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, _));
          break;
        case `contentEditable`:
        case `spellCheck`:
        case `draggable`:
        case `value`:
        case `autoReverse`:
        case `externalResourcesRequired`:
        case `focusable`:
        case `preserveAlpha`:
          _ != null && typeof _ != `function` && typeof _ != `symbol`
            ? _.setAttribute(_, `` + _)
            : _.removeAttribute(_);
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
          _ && typeof _ != `function` && typeof _ != `symbol`
            ? _.setAttribute(_, ``)
            : _.removeAttribute(_);
          break;
        case `capture`:
        case `download`:
          !0 === _
            ? _.setAttribute(_, ``)
            : !1 !== _ &&
                _ != null &&
                typeof _ != `function` &&
                typeof _ != `symbol`
              ? _.setAttribute(_, _)
              : _.removeAttribute(_);
          break;
        case `cols`:
        case `rows`:
        case `size`:
        case `span`:
          _ != null &&
          typeof _ != `function` &&
          typeof _ != `symbol` &&
          !isNaN(_) &&
          1 <= _
            ? _.setAttribute(_, _)
            : _.removeAttribute(_);
          break;
        case `rowSpan`:
        case `start`:
          _ == null ||
          typeof _ == `function` ||
          typeof _ == `symbol` ||
          isNaN(_)
            ? _.removeAttribute(_)
            : _.setAttribute(_, _);
          break;
        case `popover`:
          (_(`beforetoggle`, _), _(`toggle`, _), _(_, `popover`, _));
          break;
        case `xlinkActuate`:
          _(_, `http://www.w3.org/1999/xlink`, `xlink:actuate`, _);
          break;
        case `xlinkArcrole`:
          _(_, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, _);
          break;
        case `xlinkRole`:
          _(_, `http://www.w3.org/1999/xlink`, `xlink:role`, _);
          break;
        case `xlinkShow`:
          _(_, `http://www.w3.org/1999/xlink`, `xlink:show`, _);
          break;
        case `xlinkTitle`:
          _(_, `http://www.w3.org/1999/xlink`, `xlink:title`, _);
          break;
        case `xlinkType`:
          _(_, `http://www.w3.org/1999/xlink`, `xlink:type`, _);
          break;
        case `xmlBase`:
          _(_, `http://www.w3.org/XML/1998/namespace`, `xml:base`, _);
          break;
        case `xmlLang`:
          _(_, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, _);
          break;
        case `xmlSpace`:
          _(_, `http://www.w3.org/XML/1998/namespace`, `xml:space`, _);
          break;
        case `is`:
          _(_, `is`, _);
          break;
        case `innerText`:
        case `textContent`:
          break;
        default:
          (!(2 < _.length) ||
            (_[0] !== `o` && _[0] !== `O`) ||
            (_[1] !== `n` && _[1] !== `N`)) &&
            ((_ = _.get(_) || _), _(_, _, _));
      }
    }
    function _(_, _, _, _, _, _) {
      switch (_) {
        case `style`:
          _(_, _, _);
          break;
        case `dangerouslySetInnerHTML`:
          if (_ != null) {
            if (typeof _ != `object` || !(`__html` in _)) throw Error(_(61));
            if (((_ = _.__html), _ != null)) {
              if (_.children != null) throw Error(_(60));
              _.innerHTML = _;
            }
          }
          break;
        case `children`:
          typeof _ == `string`
            ? _(_, _)
            : (typeof _ == `number` || typeof _ == `bigint`) && _(_, `` + _);
          break;
        case `onScroll`:
          _ != null && _(`scroll`, _);
          break;
        case `onScrollEnd`:
          _ != null && _(`scrollend`, _);
          break;
        case `onClick`:
          _ != null && (_.onclick = _);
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
          if (!_.hasOwnProperty(_))
            _: {
              if (
                _[0] === `o` &&
                _[1] === `n` &&
                ((_ = _.endsWith(`Capture`)),
                (_ = _.slice(2, _ ? _.length - 7 : void 0)),
                (_ = _[_] || null),
                (_ = _ == null ? null : _[_]),
                typeof _ == `function` && _.removeEventListener(_, _, _),
                typeof _ == `function`)
              ) {
                (typeof _ != `function` &&
                  _ !== null &&
                  (_ in _
                    ? (_[_] = null)
                    : _.hasAttribute(_) && _.removeAttribute(_)),
                  _.addEventListener(_, _, _));
                break _;
              }
              _ in _
                ? (_[_] = _)
                : !0 === _
                  ? _.setAttribute(_, ``)
                  : _(_, _, _);
            }
      }
    }
    function _(_, _, _) {
      switch (_) {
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
          (_(`error`, _), _(`load`, _));
          var _ = !1,
            _ = !1,
            _;
          for (_ in _)
            if (_.hasOwnProperty(_)) {
              var _ = _[_];
              if (_ != null)
                switch (_) {
                  case `src`:
                    _ = !0;
                    break;
                  case `srcSet`:
                    _ = !0;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    throw Error(_(137, _));
                  default:
                    _(_, _, _, _, _, null);
                }
            }
          (_ && _(_, _, `srcSet`, _.srcSet, _, null),
            _ && _(_, _, `src`, _.src, _, null));
          return;
        case `input`:
          _(`invalid`, _);
          var _ = (_ = _ = _ = null),
            _ = null,
            _ = null;
          for (_ in _)
            if (_.hasOwnProperty(_)) {
              var _ = _[_];
              if (_ != null)
                switch (_) {
                  case `name`:
                    _ = _;
                    break;
                  case `type`:
                    _ = _;
                    break;
                  case `checked`:
                    _ = _;
                    break;
                  case `defaultChecked`:
                    _ = _;
                    break;
                  case `value`:
                    _ = _;
                    break;
                  case `defaultValue`:
                    _ = _;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    if (_ != null) throw Error(_(137, _));
                    break;
                  default:
                    _(_, _, _, _, _, null);
                }
            }
          _(_, _, _, _, _, _, _, !1);
          return;
        case `select`:
          for (_ in (_(`invalid`, _), (_ = _ = _ = null), _))
            if (_.hasOwnProperty(_) && ((_ = _[_]), _ != null))
              switch (_) {
                case `value`:
                  _ = _;
                  break;
                case `defaultValue`:
                  _ = _;
                  break;
                case `multiple`:
                  _ = _;
                default:
                  _(_, _, _, _, _, null);
              }
          ((_ = _),
            (_ = _),
            (_.multiple = !!_),
            _ == null ? _ != null && _(_, !!_, _, !0) : _(_, !!_, _, !1));
          return;
        case `textarea`:
          for (_ in (_(`invalid`, _), (_ = _ = _ = null), _))
            if (_.hasOwnProperty(_) && ((_ = _[_]), _ != null))
              switch (_) {
                case `value`:
                  _ = _;
                  break;
                case `defaultValue`:
                  _ = _;
                  break;
                case `children`:
                  _ = _;
                  break;
                case `dangerouslySetInnerHTML`:
                  if (_ != null) throw Error(_(91));
                  break;
                default:
                  _(_, _, _, _, _, null);
              }
          _(_, _, _, _);
          return;
        case `option`:
          for (_ in _)
            if (_.hasOwnProperty(_) && ((_ = _[_]), _ != null))
              switch (_) {
                case `selected`:
                  _.selected =
                    _ && typeof _ != `function` && typeof _ != `symbol`;
                  break;
                default:
                  _(_, _, _, _, _, null);
              }
          return;
        case `dialog`:
          (_(`beforetoggle`, _), _(`toggle`, _), _(`cancel`, _), _(`close`, _));
          break;
        case `iframe`:
        case `object`:
          _(`load`, _);
          break;
        case `video`:
        case `audio`:
          for (_ = 0; _ < _.length; _++) _(_[_], _);
          break;
        case `image`:
          (_(`error`, _), _(`load`, _));
          break;
        case `details`:
          _(`toggle`, _);
          break;
        case `embed`:
        case `source`:
        case `link`:
          (_(`error`, _), _(`load`, _));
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
          for (_ in _)
            if (_.hasOwnProperty(_) && ((_ = _[_]), _ != null))
              switch (_) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  throw Error(_(137, _));
                default:
                  _(_, _, _, _, _, null);
              }
          return;
        default:
          if (_(_)) {
            for (_ in _)
              _.hasOwnProperty(_) &&
                ((_ = _[_]), _ !== void 0 && _(_, _, _, _, _, void 0));
            return;
          }
      }
      for (_ in _)
        _.hasOwnProperty(_) &&
          ((_ = _[_]), _ != null && _(_, _, _, _, _, null));
    }
    function _(_, _, _, _) {
      switch (_) {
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
          var _ = null,
            _ = null,
            _ = null,
            _ = null,
            _ = null,
            _ = null,
            _ = null;
          for (_ in _) {
            var _ = _[_];
            if (_.hasOwnProperty(_) && _ != null)
              switch (_) {
                case `checked`:
                  break;
                case `value`:
                  break;
                case `defaultValue`:
                  _ = _;
                default:
                  _.hasOwnProperty(_) || _(_, _, _, null, _, _);
              }
          }
          for (var _ in _) {
            var _ = _[_];
            if (((_ = _[_]), _.hasOwnProperty(_) && (_ != null || _ != null)))
              switch (_) {
                case `type`:
                  _ = _;
                  break;
                case `name`:
                  _ = _;
                  break;
                case `checked`:
                  _ = _;
                  break;
                case `defaultChecked`:
                  _ = _;
                  break;
                case `value`:
                  _ = _;
                  break;
                case `defaultValue`:
                  _ = _;
                  break;
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (_ != null) throw Error(_(137, _));
                  break;
                default:
                  _ !== _ && _(_, _, _, _, _, _);
              }
          }
          _(_, _, _, _, _, _, _, _);
          return;
        case `select`:
          for (_ in ((_ = _ = _ = _ = null), _))
            if (((_ = _[_]), _.hasOwnProperty(_) && _ != null))
              switch (_) {
                case `value`:
                  break;
                case `multiple`:
                  _ = _;
                default:
                  _.hasOwnProperty(_) || _(_, _, _, null, _, _);
              }
          for (_ in _)
            if (
              ((_ = _[_]),
              (_ = _[_]),
              _.hasOwnProperty(_) && (_ != null || _ != null))
            )
              switch (_) {
                case `value`:
                  _ = _;
                  break;
                case `defaultValue`:
                  _ = _;
                  break;
                case `multiple`:
                  _ = _;
                default:
                  _ !== _ && _(_, _, _, _, _, _);
              }
          ((_ = _),
            (_ = _),
            (_ = _),
            _ == null
              ? !!_ != !!_ &&
                (_ == null ? _(_, !!_, _ ? [] : ``, !1) : _(_, !!_, _, !0))
              : _(_, !!_, _, !1));
          return;
        case `textarea`:
          for (_ in ((_ = _ = null), _))
            if (
              ((_ = _[_]),
              _.hasOwnProperty(_) && _ != null && !_.hasOwnProperty(_))
            )
              switch (_) {
                case `value`:
                  break;
                case `children`:
                  break;
                default:
                  _(_, _, _, null, _, _);
              }
          for (_ in _)
            if (
              ((_ = _[_]),
              (_ = _[_]),
              _.hasOwnProperty(_) && (_ != null || _ != null))
            )
              switch (_) {
                case `value`:
                  _ = _;
                  break;
                case `defaultValue`:
                  _ = _;
                  break;
                case `children`:
                  break;
                case `dangerouslySetInnerHTML`:
                  if (_ != null) throw Error(_(91));
                  break;
                default:
                  _ !== _ && _(_, _, _, _, _, _);
              }
          _(_, _, _);
          return;
        case `option`:
          for (var _ in _)
            if (
              ((_ = _[_]),
              _.hasOwnProperty(_) && _ != null && !_.hasOwnProperty(_))
            )
              switch (_) {
                case `selected`:
                  _.selected = !1;
                  break;
                default:
                  _(_, _, _, null, _, _);
              }
          for (_ in _)
            if (
              ((_ = _[_]),
              (_ = _[_]),
              _.hasOwnProperty(_) && _ !== _ && (_ != null || _ != null))
            )
              switch (_) {
                case `selected`:
                  _.selected =
                    _ && typeof _ != `function` && typeof _ != `symbol`;
                  break;
                default:
                  _(_, _, _, _, _, _);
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
          for (var _ in _)
            ((_ = _[_]),
              _.hasOwnProperty(_) &&
                _ != null &&
                !_.hasOwnProperty(_) &&
                _(_, _, _, null, _, _));
          for (_ in _)
            if (
              ((_ = _[_]),
              (_ = _[_]),
              _.hasOwnProperty(_) && _ !== _ && (_ != null || _ != null))
            )
              switch (_) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (_ != null) throw Error(_(137, _));
                  break;
                default:
                  _(_, _, _, _, _, _);
              }
          return;
        default:
          if (_(_)) {
            for (var _ in _)
              ((_ = _[_]),
                _.hasOwnProperty(_) &&
                  _ !== void 0 &&
                  !_.hasOwnProperty(_) &&
                  _(_, _, _, void 0, _, _));
            for (_ in _)
              ((_ = _[_]),
                (_ = _[_]),
                !_.hasOwnProperty(_) ||
                  _ === _ ||
                  (_ === void 0 && _ === void 0) ||
                  _(_, _, _, _, _, _));
            return;
          }
      }
      for (var _ in _)
        ((_ = _[_]),
          _.hasOwnProperty(_) &&
            _ != null &&
            !_.hasOwnProperty(_) &&
            _(_, _, _, null, _, _));
      for (_ in _)
        ((_ = _[_]),
          (_ = _[_]),
          !_.hasOwnProperty(_) ||
            _ === _ ||
            (_ == null && _ == null) ||
            _(_, _, _, _, _, _));
    }
    function _(_) {
      switch (_) {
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
    function _() {
      if (typeof performance.getEntriesByType == `function`) {
        for (
          var _ = 0, _ = 0, _ = performance.getEntriesByType(`resource`), _ = 0;
          _ < _.length;
          _++
        ) {
          var _ = _[_],
            _ = _.transferSize,
            _ = _.initiatorType,
            _ = _.duration;
          if (_ && _ && _(_)) {
            for (_ = 0, _ = _.responseEnd, _ += 1; _ < _.length; _++) {
              var _ = _[_],
                _ = _.startTime;
              if (_ > _) break;
              var _ = _.transferSize,
                _ = _.initiatorType;
              _ &&
                _(_) &&
                ((_ = _.responseEnd),
                (_ += _ * (_ < _ ? 1 : (_ - _) / (_ - _))));
            }
            if ((--_, (_ += (8 * (_ + _)) / (_.duration / 1e3)), _++, 10 < _))
              break;
          }
        }
        if (0 < _) return _ / _ / 1e6;
      }
      return navigator.connection &&
        ((_ = navigator.connection.downlink), typeof _ == `number`)
        ? _
        : 5;
    }
    var _ = null,
      _ = null;
    function _(_) {
      return _.nodeType === 9 ? _ : _.ownerDocument;
    }
    function _(_) {
      switch (_) {
        case `http://www.w3.org/2000/svg`:
          return 1;
        case `http://www.w3.org/1998/Math/MathML`:
          return 2;
        default:
          return 0;
      }
    }
    function _(_, _) {
      if (_ === 0)
        switch (_) {
          case `svg`:
            return 1;
          case `math`:
            return 2;
          default:
            return 0;
        }
      return _ === 1 && _ === `foreignObject` ? 0 : _;
    }
    function _(_, _) {
      return (
        _ === `textarea` ||
        _ === `noscript` ||
        typeof _.children == `string` ||
        typeof _.children == `number` ||
        typeof _.children == `bigint` ||
        (typeof _.dangerouslySetInnerHTML == `object` &&
          _.dangerouslySetInnerHTML !== null &&
          _.dangerouslySetInnerHTML.__html != null)
      );
    }
    var _ = null;
    function _() {
      var _ = window.event;
      return _ && _.type === `popstate`
        ? _ !== _ && ((_ = _), !0)
        : ((_ = null), !1);
    }
    var _ = typeof setTimeout == `function` ? setTimeout : void 0,
      _ = typeof clearTimeout == `function` ? clearTimeout : void 0,
      _ = typeof Promise == `function` ? Promise : void 0,
      _ =
        typeof queueMicrotask == `function`
          ? queueMicrotask
          : _ === void 0
            ? _
            : function (_) {
                return _.resolve(null).then(_).catch(_);
              };
    function _(_) {
      setTimeout(function () {
        throw _;
      });
    }
    function _(_) {
      return _ === `head`;
    }
    function _(_, _) {
      var _ = _,
        _ = 0;
      do {
        var _ = _.nextSibling;
        if ((_.removeChild(_), _ && _.nodeType === 8)) {
          if (((_ = _.data), _ === `/$` || _ === `/&`)) {
            if (_ === 0) {
              (_.removeChild(_), _(_));
              return;
            }
            _--;
          } else if (
            _ === `$` ||
            _ === `$?` ||
            _ === `$~` ||
            _ === `$!` ||
            _ === `&`
          )
            _++;
          else if (_ === `html`) _(_.ownerDocument.documentElement);
          else if (_ === `head`) {
            ((_ = _.ownerDocument.head), _(_));
            for (var _ = _.firstChild; _;) {
              var _ = _.nextSibling,
                _ = _.nodeName;
              (_[_] ||
                _ === `SCRIPT` ||
                _ === `STYLE` ||
                (_ === `LINK` && _.rel.toLowerCase() === `stylesheet`) ||
                _.removeChild(_),
                (_ = _));
            }
          } else _ === `body` && _(_.ownerDocument.body);
        }
        _ = _;
      } while (_);
      _(_);
    }
    function _(_, _) {
      var _ = _;
      _ = 0;
      do {
        var _ = _.nextSibling;
        if (
          (_.nodeType === 1
            ? _
              ? ((_._stashedDisplay = _.style.display),
                (_.style.display = `none`))
              : ((_.style.display = _._stashedDisplay || ``),
                _.getAttribute(`style`) === `` && _.removeAttribute(`style`))
            : _.nodeType === 3 &&
              (_
                ? ((_._stashedText = _.nodeValue), (_.nodeValue = ``))
                : (_.nodeValue = _._stashedText || ``)),
          _ && _.nodeType === 8)
        ) {
          if (((_ = _.data), _ === `/$`)) {
            if (_ === 0) break;
            _--;
          } else (_ !== `$` && _ !== `$?` && _ !== `$~` && _ !== `$!`) || _++;
        }
        _ = _;
      } while (_);
    }
    function _(_) {
      var _ = _.firstChild;
      for (_ && _.nodeType === 10 && (_ = _.nextSibling); _;) {
        var _ = _;
        switch (((_ = _.nextSibling), _.nodeName)) {
          case `HTML`:
          case `HEAD`:
          case `BODY`:
            (_(_), _(_));
            continue;
          case `SCRIPT`:
          case `STYLE`:
            continue;
          case `LINK`:
            if (_.rel.toLowerCase() === `stylesheet`) continue;
        }
        _.removeChild(_);
      }
    }
    function _(_, _, _, _) {
      for (; _.nodeType === 1;) {
        var _ = _;
        if (_.nodeName.toLowerCase() !== _.toLowerCase()) {
          if (!_ && (_.nodeName !== `INPUT` || _.type !== `hidden`)) break;
        } else if (!_) {
          if (_ === `input` && _.type === `hidden`) {
            var _ = _.name == null ? null : `` + _.name;
            if (_.type === `hidden` && _.getAttribute(`name`) === _) return _;
          } else return _;
        } else if (!_[_])
          switch (_) {
            case `meta`:
              if (!_.hasAttribute(`itemprop`)) break;
              return _;
            case `link`:
              if (
                ((_ = _.getAttribute(`rel`)),
                (_ === `stylesheet` && _.hasAttribute(`data-precedence`)) ||
                  _ !== _.rel ||
                  _.getAttribute(`href`) !==
                    (_.href == null || _.href === `` ? null : _.href) ||
                  _.getAttribute(`crossorigin`) !==
                    (_.crossOrigin == null ? null : _.crossOrigin) ||
                  _.getAttribute(`title`) !==
                    (_.title == null ? null : _.title))
              )
                break;
              return _;
            case `style`:
              if (_.hasAttribute(`data-precedence`)) break;
              return _;
            case `script`:
              if (
                ((_ = _.getAttribute(`src`)),
                (_ !== (_.src == null ? null : _.src) ||
                  _.getAttribute(`type`) !== (_.type == null ? null : _.type) ||
                  _.getAttribute(`crossorigin`) !==
                    (_.crossOrigin == null ? null : _.crossOrigin)) &&
                  _ &&
                  _.hasAttribute(`async`) &&
                  !_.hasAttribute(`itemprop`))
              )
                break;
              return _;
            default:
              return _;
          }
        if (((_ = _(_.nextSibling)), _ === null)) break;
      }
      return null;
    }
    function _(_, _, _) {
      if (_ === ``) return null;
      for (; _.nodeType !== 3;)
        if (
          ((_.nodeType !== 1 ||
            _.nodeName !== `INPUT` ||
            _.type !== `hidden`) &&
            !_) ||
          ((_ = _(_.nextSibling)), _ === null)
        )
          return null;
      return _;
    }
    function _(_, _) {
      for (; _.nodeType !== 8;)
        if (
          ((_.nodeType !== 1 ||
            _.nodeName !== `INPUT` ||
            _.type !== `hidden`) &&
            !_) ||
          ((_ = _(_.nextSibling)), _ === null)
        )
          return null;
      return _;
    }
    function _(_) {
      return _.data === `$?` || _.data === `$~`;
    }
    function _(_) {
      return (
        _.data === `$!` ||
        (_.data === `$?` && _.ownerDocument.readyState !== `loading`)
      );
    }
    function _(_, _) {
      var _ = _.ownerDocument;
      if (_.data === `$~`) _._reactRetry = _;
      else if (_.data !== `$?` || _.readyState !== `loading`) _();
      else {
        var _ = function () {
          (_(), _.removeEventListener(`DOMContentLoaded`, _));
        };
        (_.addEventListener(`DOMContentLoaded`, _), (_._reactRetry = _));
      }
    }
    function _(_) {
      for (; _ != null; _ = _.nextSibling) {
        var _ = _.nodeType;
        if (_ === 1 || _ === 3) break;
        if (_ === 8) {
          if (
            ((_ = _.data),
            _ === `$` ||
              _ === `$!` ||
              _ === `$?` ||
              _ === `$~` ||
              _ === `&` ||
              _ === `F!` ||
              _ === `F`)
          )
            break;
          if (_ === `/$` || _ === `/&`) return null;
        }
      }
      return _;
    }
    var _ = null;
    function _(_) {
      _ = _.nextSibling;
      for (var _ = 0; _;) {
        if (_.nodeType === 8) {
          var _ = _.data;
          if (_ === `/$` || _ === `/&`) {
            if (_ === 0) return _(_.nextSibling);
            _--;
          } else
            (_ !== `$` &&
              _ !== `$!` &&
              _ !== `$?` &&
              _ !== `$~` &&
              _ !== `&`) ||
              _++;
        }
        _ = _.nextSibling;
      }
      return null;
    }
    function _(_) {
      _ = _.previousSibling;
      for (var _ = 0; _;) {
        if (_.nodeType === 8) {
          var _ = _.data;
          if (
            _ === `$` ||
            _ === `$!` ||
            _ === `$?` ||
            _ === `$~` ||
            _ === `&`
          ) {
            if (_ === 0) return _;
            _--;
          } else (_ !== `/$` && _ !== `/&`) || _++;
        }
        _ = _.previousSibling;
      }
      return null;
    }
    function _(_, _, _) {
      switch (((_ = _(_)), _)) {
        case `html`:
          if (((_ = _.documentElement), !_)) throw Error(_(452));
          return _;
        case `head`:
          if (((_ = _.head), !_)) throw Error(_(453));
          return _;
        case `body`:
          if (((_ = _.body), !_)) throw Error(_(454));
          return _;
        default:
          throw Error(_(451));
      }
    }
    function _(_) {
      for (var _ = _.attributes; _.length;) _.removeAttributeNode(_[0]);
      _(_);
    }
    var _ = new Map(),
      _ = new Set();
    function _(_) {
      return typeof _.getRootNode == `function`
        ? _.getRootNode()
        : _.nodeType === 9
          ? _
          : _.ownerDocument;
    }
    var _ = _._;
    _._ = {
      _: _,
      _: _,
      _: _,
      _: _,
      _: _,
      _: _,
      _: _,
      _: _,
      _: _,
    };
    function _() {
      var _ = _._(),
        _ = _();
      return _ || _;
    }
    function _(_) {
      var _ = _(_);
      _ !== null && _.tag === 5 && _.type === `form` ? _(_) : _._(_);
    }
    var _ = typeof document > `u` ? null : document;
    function _(_, _, _) {
      var _ = _;
      if (_ && typeof _ == `string` && _) {
        var _ = _(_);
        ((_ = `link[rel="` + _ + `"][href="` + _ + `"]`),
          typeof _ == `string` && (_ += `[crossorigin="` + _ + `"]`),
          _.has(_) ||
            (_.add(_),
            (_ = {
              rel: _,
              crossOrigin: _,
              href: _,
            }),
            _.querySelector(_) === null &&
              ((_ = _.createElement(`link`)),
              _(_, `link`, _),
              _(_),
              _.head.appendChild(_))));
      }
    }
    function _(_) {
      (_._(_), _(`dns-prefetch`, _, null));
    }
    function _(_, _) {
      (_._(_, _), _(`preconnect`, _, _));
    }
    function _(_, _, _) {
      _._(_, _, _);
      var _ = _;
      if (_ && _ && _) {
        var _ = `link[rel="preload"][as="` + _(_) + `"]`;
        _ === `image` && _ && _.imageSrcSet
          ? ((_ += `[imagesrcset="` + _(_.imageSrcSet) + `"]`),
            typeof _.imageSizes == `string` &&
              (_ += `[imagesizes="` + _(_.imageSizes) + `"]`))
          : (_ += `[href="` + _(_) + `"]`);
        var _ = _;
        switch (_) {
          case `style`:
            _ = _(_);
            break;
          case `script`:
            _ = _(_);
        }
        _.has(_) ||
          ((_ = _(
            {
              rel: `preload`,
              href: _ === `image` && _ && _.imageSrcSet ? void 0 : _,
              _: _,
            },
            _,
          )),
          _.set(_, _),
          _.querySelector(_) !== null ||
            (_ === `style` && _.querySelector(_(_))) ||
            (_ === `script` && _.querySelector(_(_))) ||
            ((_ = _.createElement(`link`)),
            _(_, `link`, _),
            _(_),
            _.head.appendChild(_)));
      }
    }
    function _(_, _) {
      _._(_, _);
      var _ = _;
      if (_ && _) {
        var _ = _ && typeof _._ == `string` ? _._ : `script`,
          _ =
            `link[rel="modulepreload"][as="` + _(_) + `"][href="` + _(_) + `"]`,
          _ = _;
        switch (_) {
          case `audioworklet`:
          case `paintworklet`:
          case `serviceworker`:
          case `sharedworker`:
          case `worker`:
          case `script`:
            _ = _(_);
        }
        if (
          !_.has(_) &&
          ((_ = _(
            {
              rel: `modulepreload`,
              href: _,
            },
            _,
          )),
          _.set(_, _),
          _.querySelector(_) === null)
        ) {
          switch (_) {
            case `audioworklet`:
            case `paintworklet`:
            case `serviceworker`:
            case `sharedworker`:
            case `worker`:
            case `script`:
              if (_.querySelector(_(_))) return;
          }
          ((_ = _.createElement(`link`)),
            _(_, `link`, _),
            _(_),
            _.head.appendChild(_));
        }
      }
    }
    function _(_, _, _) {
      _._(_, _, _);
      var _ = _;
      if (_ && _) {
        var _ = _(_).hoistableStyles,
          _ = _(_);
        _ ||= `default`;
        var _ = _.get(_);
        if (!_) {
          var _ = {
            loading: 0,
            preload: null,
          };
          if ((_ = _.querySelector(_(_)))) _.loading = 5;
          else {
            ((_ = _(
              {
                rel: `stylesheet`,
                href: _,
                "data-precedence": _,
              },
              _,
            )),
              (_ = _.get(_)) && _(_, _));
            var _ = (_ = _.createElement(`link`));
            (_(_),
              _(_, `link`, _),
              (_._ = new Promise(function (_, _) {
                ((_.onload = _), (_.onerror = _));
              })),
              _.addEventListener(`load`, function () {
                _.loading |= 1;
              }),
              _.addEventListener(`error`, function () {
                _.loading |= 2;
              }),
              (_.loading |= 4),
              _(_, _, _));
          }
          ((_ = {
            type: `stylesheet`,
            instance: _,
            count: 1,
            state: _,
          }),
            _.set(_, _));
        }
      }
    }
    function _(_, _) {
      _._(_, _);
      var _ = _;
      if (_ && _) {
        var _ = _(_).hoistableScripts,
          _ = _(_),
          _ = _.get(_);
        _ ||
          ((_ = _.querySelector(_(_))),
          _ ||
            ((_ = _(
              {
                src: _,
                async: !0,
              },
              _,
            )),
            (_ = _.get(_)) && _(_, _),
            (_ = _.createElement(`script`)),
            _(_),
            _(_, `link`, _),
            _.head.appendChild(_)),
          (_ = {
            type: `script`,
            instance: _,
            count: 1,
            state: null,
          }),
          _.set(_, _));
      }
    }
    function _(_, _) {
      _._(_, _);
      var _ = _;
      if (_ && _) {
        var _ = _(_).hoistableScripts,
          _ = _(_),
          _ = _.get(_);
        _ ||
          ((_ = _.querySelector(_(_))),
          _ ||
            ((_ = _(
              {
                src: _,
                async: !0,
                type: `module`,
              },
              _,
            )),
            (_ = _.get(_)) && _(_, _),
            (_ = _.createElement(`script`)),
            _(_),
            _(_, `link`, _),
            _.head.appendChild(_)),
          (_ = {
            type: `script`,
            instance: _,
            count: 1,
            state: null,
          }),
          _.set(_, _));
      }
    }
    function _(_, _, _, _) {
      var _ = (_ = _.current) ? _(_) : null;
      if (!_) throw Error(_(446));
      switch (_) {
        case `meta`:
        case `title`:
          return null;
        case `style`:
          return typeof _.precedence == `string` && typeof _.href == `string`
            ? ((_ = _(_.href)),
              (_ = _(_).hoistableStyles),
              (_ = _.get(_)),
              _ ||
                ((_ = {
                  type: `style`,
                  instance: null,
                  count: 0,
                  state: null,
                }),
                _.set(_, _)),
              _)
            : {
                type: `void`,
                instance: null,
                count: 0,
                state: null,
              };
        case `link`:
          if (
            _.rel === `stylesheet` &&
            typeof _.href == `string` &&
            typeof _.precedence == `string`
          ) {
            _ = _(_.href);
            var _ = _(_).hoistableStyles,
              _ = _.get(_);
            if (
              (_ ||
                ((_ = _.ownerDocument || _),
                (_ = {
                  type: `stylesheet`,
                  instance: null,
                  count: 0,
                  state: {
                    loading: 0,
                    preload: null,
                  },
                }),
                _.set(_, _),
                (_ = _.querySelector(_(_))) &&
                  !_._ &&
                  ((_.instance = _), (_.state.loading = 5)),
                _.has(_) ||
                  ((_ = {
                    rel: `preload`,
                    _: `style`,
                    href: _.href,
                    crossOrigin: _.crossOrigin,
                    integrity: _.integrity,
                    media: _.media,
                    hrefLang: _.hrefLang,
                    referrerPolicy: _.referrerPolicy,
                  }),
                  _.set(_, _),
                  _ || _(_, _, _, _.state))),
              _ && _ === null)
            )
              throw Error(_(528, ``));
            return _;
          }
          if (_ && _ !== null) throw Error(_(529, ``));
          return null;
        case `script`:
          return (
            (_ = _.async),
            (_ = _.src),
            typeof _ == `string` &&
            _ &&
            typeof _ != `function` &&
            typeof _ != `symbol`
              ? ((_ = _(_)),
                (_ = _(_).hoistableScripts),
                (_ = _.get(_)),
                _ ||
                  ((_ = {
                    type: `script`,
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  _.set(_, _)),
                _)
              : {
                  type: `void`,
                  instance: null,
                  count: 0,
                  state: null,
                }
          );
        default:
          throw Error(_(444, _));
      }
    }
    function _(_) {
      return `href="` + _(_) + `"`;
    }
    function _(_) {
      return `link[rel="stylesheet"][` + _ + `]`;
    }
    function _(_) {
      return _({}, _, {
        "data-precedence": _.precedence,
        precedence: null,
      });
    }
    function _(_, _, _, _) {
      _.querySelector(`link[rel="preload"][as="style"][` + _ + `]`)
        ? (_.loading = 1)
        : ((_ = _.createElement(`link`)),
          (_.preload = _),
          _.addEventListener(`load`, function () {
            return (_.loading |= 1);
          }),
          _.addEventListener(`error`, function () {
            return (_.loading |= 2);
          }),
          _(_, `link`, _),
          _(_),
          _.head.appendChild(_));
    }
    function _(_) {
      return `[src="` + _(_) + `"]`;
    }
    function _(_) {
      return `script[async]` + _;
    }
    function _(_, _, _) {
      if ((_.count++, _.instance === null))
        switch (_.type) {
          case `style`:
            var _ = _.querySelector(`style[data-href~="` + _(_.href) + `"]`);
            if (_) return ((_.instance = _), _(_), _);
            var _ = _({}, _, {
              "data-href": _.href,
              "data-precedence": _.precedence,
              href: null,
              precedence: null,
            });
            return (
              (_ = (_.ownerDocument || _).createElement(`style`)),
              _(_),
              _(_, `style`, _),
              _(_, _.precedence, _),
              (_.instance = _)
            );
          case `stylesheet`:
            _ = _(_.href);
            var _ = _.querySelector(_(_));
            if (_) return ((_.state.loading |= 4), (_.instance = _), _(_), _);
            ((_ = _(_)),
              (_ = _.get(_)) && _(_, _),
              (_ = (_.ownerDocument || _).createElement(`link`)),
              _(_));
            var _ = _;
            return (
              (_._ = new Promise(function (_, _) {
                ((_.onload = _), (_.onerror = _));
              })),
              _(_, `link`, _),
              (_.state.loading |= 4),
              _(_, _.precedence, _),
              (_.instance = _)
            );
          case `script`:
            return (
              (_ = _(_.src)),
              (_ = _.querySelector(_(_)))
                ? ((_.instance = _), _(_), _)
                : ((_ = _),
                  (_ = _.get(_)) && ((_ = _({}, _)), _(_, _)),
                  (_ = _.ownerDocument || _),
                  (_ = _.createElement(`script`)),
                  _(_),
                  _(_, `link`, _),
                  _.head.appendChild(_),
                  (_.instance = _))
            );
          case `void`:
            return null;
          default:
            throw Error(_(443, _.type));
        }
      else
        _.type === `stylesheet` &&
          !(_.state.loading & 4) &&
          ((_ = _.instance), (_.state.loading |= 4), _(_, _.precedence, _));
      return _.instance;
    }
    function _(_, _, _) {
      for (
        var _ = _.querySelectorAll(
            `link[rel="stylesheet"][data-precedence],style[data-precedence]`,
          ),
          _ = _.length ? _[_.length - 1] : null,
          _ = _,
          _ = 0;
        _ < _.length;
        _++
      ) {
        var _ = _[_];
        if (_.dataset.precedence === _) _ = _;
        else if (_ !== _) break;
      }
      _
        ? _.parentNode.insertBefore(_, _.nextSibling)
        : ((_ = _.nodeType === 9 ? _.head : _),
          _.insertBefore(_, _.firstChild));
    }
    function _(_, _) {
      ((_.crossOrigin ??= _.crossOrigin),
        (_.referrerPolicy ??= _.referrerPolicy),
        (_.title ??= _.title));
    }
    function _(_, _) {
      ((_.crossOrigin ??= _.crossOrigin),
        (_.referrerPolicy ??= _.referrerPolicy),
        (_.integrity ??= _.integrity));
    }
    var _ = null;
    function _(_, _, _) {
      if (_ === null) {
        var _ = new Map(),
          _ = (_ = new Map());
        _.set(_, _);
      } else ((_ = _), (_ = _.get(_)), _ || ((_ = new Map()), _.set(_, _)));
      if (_.has(_)) return _;
      for (
        _.set(_, null), _ = _.getElementsByTagName(_), _ = 0;
        _ < _.length;
        _++
      ) {
        var _ = _[_];
        if (
          !(
            _[_] ||
            _[_] ||
            (_ === `link` && _.getAttribute(`rel`) === `stylesheet`)
          ) &&
          _.namespaceURI !== `http://www.w3.org/2000/svg`
        ) {
          var _ = _.getAttribute(_) || ``;
          _ = _ + _;
          var _ = _.get(_);
          _ ? _.push(_) : _.set(_, [_]);
        }
      }
      return _;
    }
    function _(_, _, _) {
      ((_ = _.ownerDocument || _),
        _.head.insertBefore(
          _,
          _ === `title` ? _.querySelector(`head > title`) : null,
        ));
    }
    function _(_, _, _) {
      if (_ === 1 || _.itemProp != null) return !1;
      switch (_) {
        case `meta`:
        case `title`:
          return !0;
        case `style`:
          if (
            typeof _.precedence != `string` ||
            typeof _.href != `string` ||
            _.href === ``
          )
            break;
          return !0;
        case `link`:
          if (
            typeof _.rel != `string` ||
            typeof _.href != `string` ||
            _.href === `` ||
            _.onLoad ||
            _.onError
          )
            break;
          switch (_.rel) {
            case `stylesheet`:
              return (
                (_ = _.disabled), typeof _.precedence == `string` && _ == null
              );
            default:
              return !0;
          }
        case `script`:
          if (
            _.async &&
            typeof _.async != `function` &&
            typeof _.async != `symbol` &&
            !_.onLoad &&
            !_.onError &&
            _.src &&
            typeof _.src == `string`
          )
            return !0;
      }
      return !1;
    }
    function _(_) {
      return !(_.type === `stylesheet` && !(_.state.loading & 3));
    }
    function _(_, _, _, _) {
      if (
        _.type === `stylesheet` &&
        (typeof _.media != `string` || !1 !== matchMedia(_.media).matches) &&
        !(_.state.loading & 4)
      ) {
        if (_.instance === null) {
          var _ = _(_.href),
            _ = _.querySelector(_(_));
          if (_) {
            ((_ = _._),
              typeof _ == `object` &&
                _ &&
                typeof _.then == `function` &&
                (_.count++, (_ = _.bind(_)), _.then(_, _)),
              (_.state.loading |= 4),
              (_.instance = _),
              _(_));
            return;
          }
          ((_ = _.ownerDocument || _),
            (_ = _(_)),
            (_ = _.get(_)) && _(_, _),
            (_ = _.createElement(`link`)),
            _(_));
          var _ = _;
          ((_._ = new Promise(function (_, _) {
            ((_.onload = _), (_.onerror = _));
          })),
            _(_, `link`, _),
            (_.instance = _));
        }
        (_.stylesheets === null && (_.stylesheets = new Map()),
          _.stylesheets.set(_, _),
          (_ = _.state.preload) &&
            !(_.state.loading & 3) &&
            (_.count++,
            (_ = _.bind(_)),
            _.addEventListener(`load`, _),
            _.addEventListener(`error`, _)));
      }
    }
    var _ = 0;
    function _(_, _) {
      return (
        _.stylesheets && _.count === 0 && _(_, _.stylesheets),
        0 < _.count || 0 < _.imgCount
          ? function (_) {
              var _ = setTimeout(function () {
                if ((_.stylesheets && _(_, _.stylesheets), _.unsuspend)) {
                  var _ = _.unsuspend;
                  ((_.unsuspend = null), _());
                }
              }, 6e4 + _);
              0 < _.imgBytes && _ === 0 && (_ = 62500 * _());
              var _ = setTimeout(
                function () {
                  if (
                    ((_.waitingForImages = !1),
                    _.count === 0 &&
                      (_.stylesheets && _(_, _.stylesheets), _.unsuspend))
                  ) {
                    var _ = _.unsuspend;
                    ((_.unsuspend = null), _());
                  }
                },
                (_.imgBytes > _ ? 50 : 800) + _,
              );
              return (
                (_.unsuspend = _),
                function () {
                  ((_.unsuspend = null), clearTimeout(_), clearTimeout(_));
                }
              );
            }
          : null
      );
    }
    function _() {
      if (
        (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
      ) {
        if (this.stylesheets) _(this, this.stylesheets);
        else if (this.unsuspend) {
          var _ = this.unsuspend;
          ((this.unsuspend = null), _());
        }
      }
    }
    var _ = null;
    function _(_, _) {
      ((_.stylesheets = null),
        _.unsuspend !== null &&
          (_.count++, (_ = new Map()), _.forEach(_, _), (_ = null), _.call(_)));
    }
    function _(_, _) {
      if (!(_.state.loading & 4)) {
        var _ = _.get(_);
        if (_) var _ = _.get(null);
        else {
          ((_ = new Map()), _.set(_, _));
          for (
            var _ = _.querySelectorAll(
                `link[data-precedence],style[data-precedence]`,
              ),
              _ = 0;
            _ < _.length;
            _++
          ) {
            var _ = _[_];
            (_.nodeName === `LINK` || _.getAttribute(`media`) !== `not all`) &&
              (_.set(_.dataset.precedence, _), (_ = _));
          }
          _ && _.set(null, _);
        }
        ((_ = _.instance),
          (_ = _.getAttribute(`data-precedence`)),
          (_ = _.get(_) || _),
          _ === _ && _.set(null, _),
          _.set(_, _),
          this.count++,
          (_ = _.bind(this)),
          _.addEventListener(`load`, _),
          _.addEventListener(`error`, _),
          _
            ? _.parentNode.insertBefore(_, _.nextSibling)
            : ((_ = _.nodeType === 9 ? _.head : _),
              _.insertBefore(_, _.firstChild)),
          (_.state.loading |= 4));
      }
    }
    var _ = {
      $$typeof: _,
      Provider: null,
      Consumer: null,
      _currentValue: _,
      _currentValue2: _,
      _threadCount: 0,
    };
    function _(_, _, _, _, _, _, _, _, _) {
      ((this.tag = 1),
        (this.containerInfo = _),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = _(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = _(0)),
        (this.hiddenUpdates = _(null)),
        (this.identifierPrefix = _),
        (this.onUncaughtError = _),
        (this.onCaughtError = _),
        (this.onRecoverableError = _),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = _),
        (this.incompleteTransitions = new Map()));
    }
    function _(_, _, _, _, _, _, _, _, _, _, _, _) {
      return (
        (_ = new _(_, _, _, _, _, _, _, _, _)),
        (_ = 1),
        !0 === _ && (_ |= 24),
        (_ = _(3, null, null, _)),
        (_.current = _),
        (_.stateNode = _),
        (_ = _()),
        _.refCount++,
        (_.pooledCache = _),
        _.refCount++,
        (_.memoizedState = {
          element: _,
          isDehydrated: _,
          cache: _,
        }),
        _(_),
        _
      );
    }
    function _(_) {
      return _ ? ((_ = _), _) : _;
    }
    function _(_, _, _, _, _, _) {
      ((_ = _(_)),
        _.context === null ? (_.context = _) : (_.pendingContext = _),
        (_ = _(_)),
        (_.payload = {
          element: _,
        }),
        (_ = _ === void 0 ? null : _),
        _ !== null && (_.callback = _),
        (_ = _(_, _, _)),
        _ !== null && (_(_, _, _), _(_, _, _)));
    }
    function _(_, _) {
      if (((_ = _.memoizedState), _ !== null && _.dehydrated !== null)) {
        var _ = _.retryLane;
        _.retryLane = _ !== 0 && _ < _ ? _ : _;
      }
    }
    function _(_, _) {
      (_(_, _), (_ = _.alternate) && _(_, _));
    }
    function _(_) {
      if (_.tag === 13 || _.tag === 31) {
        var _ = _(_, 67108864);
        (_ !== null && _(_, _, 67108864), _(_, 67108864));
      }
    }
    function _(_) {
      if (_.tag === 13 || _.tag === 31) {
        var _ = _();
        _ = _(_);
        var _ = _(_, _);
        (_ !== null && _(_, _, _), _(_, _));
      }
    }
    var _ = !0;
    function _(_, _, _, _) {
      var _ = _._;
      _._ = null;
      var _ = _._;
      try {
        ((_._ = 2), _(_, _, _, _));
      } finally {
        ((_._ = _), (_._ = _));
      }
    }
    function _(_, _, _, _) {
      var _ = _._;
      _._ = null;
      var _ = _._;
      try {
        ((_._ = 8), _(_, _, _, _));
      } finally {
        ((_._ = _), (_._ = _));
      }
    }
    function _(_, _, _, _) {
      if (_) {
        var _ = _(_);
        if (_ === null) (_(_, _, _, _, _), _(_, _));
        else if (_(_, _, _, _, _)) _.stopPropagation();
        else if ((_(_, _), _ & 4 && -1 < _.indexOf(_))) {
          for (; _ !== null;) {
            var _ = _(_);
            if (_ !== null)
              switch (_.tag) {
                case 3:
                  if (
                    ((_ = _.stateNode), _.current.memoizedState.isDehydrated)
                  ) {
                    var _ = _(_.pendingLanes);
                    if (_ !== 0) {
                      var _ = _;
                      for (_.pendingLanes |= 2, _.entangledLanes |= 2; _;) {
                        var _ = 1 << (31 - _(_));
                        ((_.entanglements[1] |= _), (_ &= ~_));
                      }
                      (_(_), !(_ & 6) && ((_ = _() + 500), _(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((_ = _(_, 2)), _ !== null && _(_, _, 2), _(), _(_, 2));
              }
            if (((_ = _(_)), _ === null && _(_, _, _, _, _), _ === _)) break;
            _ = _;
          }
          _ !== null && _.stopPropagation();
        } else _(_, _, _, null, _);
      }
    }
    function _(_) {
      return ((_ = _(_)), _(_));
    }
    var _ = null;
    function _(_) {
      if (((_ = null), (_ = _(_)), _ !== null)) {
        var _ = _(_);
        if (_ === null) _ = null;
        else {
          var _ = _.tag;
          if (_ === 13) {
            if (((_ = _(_)), _ !== null)) return _;
            _ = null;
          } else if (_ === 31) {
            if (((_ = _(_)), _ !== null)) return _;
            _ = null;
          } else if (_ === 3) {
            if (_.stateNode.current.memoizedState.isDehydrated)
              return _.tag === 3 ? _.stateNode.containerInfo : null;
            _ = null;
          } else _ !== _ && (_ = null);
        }
      }
      return ((_ = _), null);
    }
    function _(_) {
      switch (_) {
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
          switch (_()) {
            case _:
              return 2;
            case _:
              return 8;
            case _:
            case _:
              return 32;
            case _:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var _ = !1,
      _ = null,
      _ = null,
      _ = null,
      _ = new Map(),
      _ = new Map(),
      _ = [],
      _ =
        `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(
          ` `,
        );
    function _(_, _) {
      switch (_) {
        case `focusin`:
        case `focusout`:
          _ = null;
          break;
        case `dragenter`:
        case `dragleave`:
          _ = null;
          break;
        case `mouseover`:
        case `mouseout`:
          _ = null;
          break;
        case `pointerover`:
        case `pointerout`:
          _.delete(_.pointerId);
          break;
        case `gotpointercapture`:
        case `lostpointercapture`:
          _.delete(_.pointerId);
      }
    }
    function _(_, _, _, _, _, _) {
      return _ === null || _.nativeEvent !== _
        ? ((_ = {
            blockedOn: _,
            domEventName: _,
            eventSystemFlags: _,
            nativeEvent: _,
            targetContainers: [_],
          }),
          _ !== null && ((_ = _(_)), _ !== null && _(_)),
          _)
        : ((_.eventSystemFlags |= _),
          (_ = _.targetContainers),
          _ !== null && _.indexOf(_) === -1 && _.push(_),
          _);
    }
    function _(_, _, _, _, _) {
      switch (_) {
        case `focusin`:
          return ((_ = _(_, _, _, _, _, _)), !0);
        case `dragenter`:
          return ((_ = _(_, _, _, _, _, _)), !0);
        case `mouseover`:
          return ((_ = _(_, _, _, _, _, _)), !0);
        case `pointerover`:
          var _ = _.pointerId;
          return (_.set(_, _(_.get(_) || null, _, _, _, _, _)), !0);
        case `gotpointercapture`:
          return (
            (_ = _.pointerId), _.set(_, _(_.get(_) || null, _, _, _, _, _)), !0
          );
      }
      return !1;
    }
    function _(_) {
      var _ = _(_.target);
      if (_ !== null) {
        var _ = _(_);
        if (_ !== null) {
          if (((_ = _.tag), _ === 13)) {
            if (((_ = _(_)), _ !== null)) {
              ((_.blockedOn = _),
                _(_.priority, function () {
                  _(_);
                }));
              return;
            }
          } else if (_ === 31) {
            if (((_ = _(_)), _ !== null)) {
              ((_.blockedOn = _),
                _(_.priority, function () {
                  _(_);
                }));
              return;
            }
          } else if (
            _ === 3 &&
            _.stateNode.current.memoizedState.isDehydrated
          ) {
            _.blockedOn = _.tag === 3 ? _.stateNode.containerInfo : null;
            return;
          }
        }
      }
      _.blockedOn = null;
    }
    function _(_) {
      if (_.blockedOn !== null) return !1;
      for (var _ = _.targetContainers; 0 < _.length;) {
        var _ = _(_.nativeEvent);
        if (_ === null) {
          _ = _.nativeEvent;
          var _ = new _.constructor(_.type, _);
          ((_ = _), _.target.dispatchEvent(_), (_ = null));
        } else return ((_ = _(_)), _ !== null && _(_), (_.blockedOn = _), !1);
        _.shift();
      }
      return !0;
    }
    function _(_, _, _) {
      _(_) && _.delete(_);
    }
    function _() {
      ((_ = !1),
        _ !== null && _(_) && (_ = null),
        _ !== null && _(_) && (_ = null),
        _ !== null && _(_) && (_ = null),
        _.forEach(_),
        _.forEach(_));
    }
    function _(_, _) {
      _.blockedOn === _ &&
        ((_.blockedOn = null),
        _ ||
          ((_ = !0),
          _.unstable_scheduleCallback(_.unstable_NormalPriority, _)));
    }
    var _ = null;
    function _(_) {
      _ !== _ &&
        ((_ = _),
        _.unstable_scheduleCallback(_.unstable_NormalPriority, function () {
          _ === _ && (_ = null);
          for (var _ = 0; _ < _.length; _ += 3) {
            var _ = _[_],
              _ = _[_ + 1],
              _ = _[_ + 2];
            if (typeof _ != `function`) {
              if (_(_ || _) === null) continue;
              break;
            }
            var _ = _(_);
            _ !== null &&
              (_.splice(_, 3),
              (_ -= 3),
              _(
                _,
                {
                  pending: !0,
                  data: _,
                  method: _.method,
                  action: _,
                },
                _,
                _,
              ));
          }
        }));
    }
    function _(_) {
      function _(_) {
        return _(_, _);
      }
      (_ !== null && _(_, _),
        _ !== null && _(_, _),
        _ !== null && _(_, _),
        _.forEach(_),
        _.forEach(_));
      for (var _ = 0; _ < _.length; _++) {
        var _ = _[_];
        _.blockedOn === _ && (_.blockedOn = null);
      }
      for (; 0 < _.length && ((_ = _[0]), _.blockedOn === null);)
        (_(_), _.blockedOn === null && _.shift());
      if (((_ = (_.ownerDocument || _).$$reactFormReplay), _ != null))
        for (_ = 0; _ < _.length; _ += 3) {
          var _ = _[_],
            _ = _[_ + 1],
            _ = _[_] || null;
          if (typeof _ == `function`) _ || _(_);
          else if (_) {
            var _ = null;
            if (_ && _.hasAttribute(`formAction`)) {
              if (((_ = _), (_ = _[_] || null))) _ = _.formAction;
              else if (_(_) !== null) continue;
            } else _ = _.action;
            (typeof _ == `function`
              ? (_[_ + 1] = _)
              : (_.splice(_, 3), (_ -= 3)),
              _(_));
          }
        }
    }
    function _() {
      function _(_) {
        _.canIntercept &&
          _.info === `react-transition` &&
          _.intercept({
            handler: function () {
              return new Promise(function (_) {
                return (_ = _);
              });
            },
            focusReset: `manual`,
            scroll: `manual`,
          });
      }
      function _() {
        (_ !== null && (_(), (_ = null)), _ || setTimeout(_, 20));
      }
      function _() {
        if (!_ && !navigation.transition) {
          var _ = navigation.currentEntry;
          _ &&
            _.url != null &&
            navigation.navigate(_.url, {
              state: _.getState(),
              info: `react-transition`,
              history: `replace`,
            });
        }
      }
      if (typeof navigation == `object`) {
        var _ = !1,
          _ = null;
        return (
          navigation.addEventListener(`navigate`, _),
          navigation.addEventListener(`navigatesuccess`, _),
          navigation.addEventListener(`navigateerror`, _),
          setTimeout(_, 100),
          function () {
            ((_ = !0),
              navigation.removeEventListener(`navigate`, _),
              navigation.removeEventListener(`navigatesuccess`, _),
              navigation.removeEventListener(`navigateerror`, _),
              _ !== null && (_(), (_ = null)));
          }
        );
      }
    }
    function _(_) {
      this._internalRoot = _;
    }
    ((_.prototype.render = _.prototype.render =
      function (_) {
        var _ = this._internalRoot;
        if (_ === null) throw Error(_(409));
        var _ = _.current;
        _(_, _(), _, _, null, null);
      }),
      (_.prototype.unmount = _.prototype.unmount =
        function () {
          var _ = this._internalRoot;
          if (_ !== null) {
            this._internalRoot = null;
            var _ = _.containerInfo;
            (_(_.current, 2, null, _, null, null), _(), (_[_] = null));
          }
        }));
    function _(_) {
      this._internalRoot = _;
    }
    _.prototype.unstable_scheduleHydration = function (_) {
      if (_) {
        var _ = _();
        _ = {
          blockedOn: null,
          target: _,
          priority: _,
        };
        for (var _ = 0; _ < _.length && _ !== 0 && _ < _[_].priority; _++);
        (_.splice(_, 0, _), _ === 0 && _(_));
      }
    };
    var _ = _.version;
    if (_ !== `19.2.9`) throw Error(_(527, _, `19.2.9`));
    _.findDOMNode = function (_) {
      var _ = _._reactInternals;
      if (_ === void 0)
        throw typeof _.render == `function`
          ? Error(_(188))
          : ((_ = Object.keys(_).join(`,`)), Error(_(268, _)));
      return (
        (_ = _(_)),
        (_ = _ === null ? null : _(_)),
        (_ = _ === null ? null : _.stateNode),
        _
      );
    };
    var _ = {
      bundleType: 0,
      version: `19.2.9`,
      rendererPackageName: `react-dom`,
      currentDispatcherRef: _,
      reconcilerVersion: `19.2.9`,
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
      var _ = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!_.isDisabled && _.supportsFiber)
        try {
          ((_ = _.inject(_)), (_ = _));
        } catch {}
    }
    _.createRoot = function (_, _) {
      if (!_(_)) throw Error(_(299));
      var _ = !1,
        _ = ``,
        _ = _,
        _ = _,
        _ = _;
      return (
        _ != null &&
          (!0 === _.unstable_strictMode && (_ = !0),
          _.identifierPrefix !== void 0 && (_ = _.identifierPrefix),
          _.onUncaughtError !== void 0 && (_ = _.onUncaughtError),
          _.onCaughtError !== void 0 && (_ = _.onCaughtError),
          _.onRecoverableError !== void 0 && (_ = _.onRecoverableError)),
        (_ = _(_, 1, !1, null, null, _, _, null, _, _, _, _)),
        (_[_] = _.current),
        _(_),
        new _(_)
      );
    };
  }),
  _ = _(
    _((_, _) => {
      function _() {
        if (
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` &&
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`
        )
          try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_);
          } catch (_) {
            console.error(_);
          }
      }
      (_(), (_.exports = _()));
    })(),
  ),
  _ = class {
    Init() {
      _.createRoot(document.getElementById(`react_root`)).render(
        _.createElement(_, {
          app: this,
        }),
      );
    }
  },
  _ = _((_, _) => {
    _.exports = function (_, _) {
      return function () {
        for (var _ = Array(arguments.length), _ = 0; _ < _.length; _++)
          _[_] = arguments[_];
        return _.apply(_, _);
      };
    };
  }),
  _ = _((_, _) => {
    var _ = _(),
      _ = Object.prototype.toString,
      _ = (function (_) {
        return function (_) {
          var _ = _.call(_);
          return _[_] || (_[_] = _.slice(8, -1).toLowerCase());
        };
      })(Object.create(null));
    function _(_) {
      return (
        (_ = _.toLowerCase()),
        function (_) {
          return _(_) === _;
        }
      );
    }
    function _(_) {
      return Array.isArray(_);
    }
    function _(_) {
      return _ === void 0;
    }
    function _(_) {
      return (
        _ !== null &&
        !_(_) &&
        _.constructor !== null &&
        !_(_.constructor) &&
        typeof _.constructor.isBuffer == `function` &&
        _.constructor.isBuffer(_)
      );
    }
    var _ = _(`ArrayBuffer`);
    function _(_) {
      return typeof ArrayBuffer < `u` && ArrayBuffer.isView
        ? ArrayBuffer.isView(_)
        : _ && _.buffer && _(_.buffer);
    }
    function _(_) {
      return typeof _ == `string`;
    }
    function _(_) {
      return typeof _ == `number`;
    }
    function _(_) {
      return typeof _ == `object` && !!_;
    }
    function _(_) {
      if (_(_) !== `object`) return !1;
      var _ = Object.getPrototypeOf(_);
      return _ === null || _ === Object.prototype;
    }
    var _ = _(`Date`),
      _ = _(`File`),
      _ = _(`Blob`),
      _ = _(`FileList`);
    function _(_) {
      return _.call(_) === `[object Function]`;
    }
    function _(_) {
      return _(_) && _(_.pipe);
    }
    function _(_) {
      var _ = `[object FormData]`;
      return (
        _ &&
        ((typeof FormData == `function` && _ instanceof FormData) ||
          _.call(_) === _ ||
          (_(_.toString) && _.toString() === _))
      );
    }
    var _ = _(`URLSearchParams`);
    function _(_) {
      return _.trim ? _.trim() : _.replace(/^\s+|\s+$/g, ``);
    }
    function _() {
      return typeof navigator < `u` &&
        (navigator.product === `ReactNative` ||
          navigator.product === `NativeScript` ||
          navigator.product === `NS`)
        ? !1
        : typeof window < `u` && typeof document < `u`;
    }
    function _(_, _) {
      if (_ != null) {
        if ((typeof _ != `object` && (_ = [_]), _(_)))
          for (var _ = 0, _ = _.length; _ < _; _++) _.call(null, _[_], _, _);
        else
          for (var _ in _)
            Object.prototype.hasOwnProperty.call(_, _) &&
              _.call(null, _[_], _, _);
      }
    }
    function _() {
      var _ = {};
      function _(_, _) {
        _[_] =
          _(_[_]) && _(_) ? _(_[_], _) : _(_) ? _({}, _) : _(_) ? _.slice() : _;
      }
      for (var _ = 0, _ = arguments.length; _ < _; _++) _(arguments[_], _);
      return _;
    }
    function _(_, _, _) {
      return (
        _(_, function (_, _) {
          _[_] = _ && typeof _ == `function` ? _(_, _) : _;
        }),
        _
      );
    }
    function _(_) {
      return (_.charCodeAt(0) === 65279 && (_ = _.slice(1)), _);
    }
    function _(_, _, _, _) {
      ((_.prototype = Object.create(_.prototype, _)),
        (_.prototype.constructor = _),
        _ && Object.assign(_.prototype, _));
    }
    function _(_, _, _) {
      var _,
        _,
        _,
        _ = {};
      _ ||= {};
      do {
        for (_ = Object.getOwnPropertyNames(_), _ = _.length; _-- > 0;)
          ((_ = _[_]), _[_] || ((_[_] = _[_]), (_[_] = !0)));
        _ = Object.getPrototypeOf(_);
      } while (_ && (!_ || _(_, _)) && _ !== Object.prototype);
      return _;
    }
    function _(_, _, _) {
      ((_ = String(_)),
        (_ === void 0 || _ > _.length) && (_ = _.length),
        (_ -= _.length));
      var _ = _.indexOf(_, _);
      return _ !== -1 && _ === _;
    }
    function _(_) {
      if (!_) return null;
      var _ = _.length;
      if (_(_)) return null;
      for (var _ = Array(_); _-- > 0;) _[_] = _[_];
      return _;
    }
    _.exports = {
      isArray: _,
      isArrayBuffer: _,
      isBuffer: _,
      isFormData: _,
      isArrayBufferView: _,
      isString: _,
      isNumber: _,
      isObject: _,
      isPlainObject: _,
      isUndefined: _,
      isDate: _,
      isFile: _,
      isBlob: _,
      isFunction: _,
      isStream: _,
      isURLSearchParams: _,
      isStandardBrowserEnv: _,
      forEach: _,
      merge: _,
      extend: _,
      trim: _,
      stripBOM: _,
      inherits: _,
      toFlatObject: _,
      kindOf: _,
      kindOfTest: _,
      endsWith: _,
      toArray: _,
      isTypedArray: (function (_) {
        return function (_) {
          return _ && _ instanceof _;
        };
      })(typeof Uint8Array < `u` && Object.getPrototypeOf(Uint8Array)),
      isFileList: _,
    };
  }),
  _ = _((_, _) => {
    var _ = _();
    function _(_) {
      return encodeURIComponent(_)
        .replace(/%3A/gi, `:`)
        .replace(/%24/g, `$`)
        .replace(/%2C/gi, `,`)
        .replace(/%20/g, `+`)
        .replace(/%5B/gi, `[`)
        .replace(/%5D/gi, `]`);
    }
    _.exports = function (_, _, _) {
      if (!_) return _;
      var _;
      if (_) _ = _(_);
      else if (_.isURLSearchParams(_)) _ = _.toString();
      else {
        var _ = [];
        (_.forEach(_, function (_, _) {
          _ != null &&
            (_.isArray(_) ? (_ += `[]`) : (_ = [_]),
            _.forEach(_, function (_) {
              (_.isDate(_)
                ? (_ = _.toISOString())
                : _.isObject(_) && (_ = JSON.stringify(_)),
                _.push(_(_) + `=` + _(_)));
            }));
        }),
          (_ = _.join(`&`)));
      }
      if (_) {
        var _ = _.indexOf(`#`);
        (_ !== -1 && (_ = _.slice(0, _)),
          (_ += (_.indexOf(`?`) === -1 ? `?` : `&`) + _));
      }
      return _;
    };
  }),
  _ = _((_, _) => {
    var _ = _();
    function _() {
      this.handlers = [];
    }
    ((_.prototype.use = function (_, _, _) {
      return (
        this.handlers.push({
          fulfilled: _,
          rejected: _,
          synchronous: _ ? _.synchronous : !1,
          runWhen: _ ? _.runWhen : null,
        }),
        this.handlers.length - 1
      );
    }),
      (_.prototype.eject = function (_) {
        this.handlers[_] && (this.handlers[_] = null);
      }),
      (_.prototype.forEach = function (_) {
        _.forEach(this.handlers, function (_) {
          _ !== null && _(_);
        });
      }),
      (_.exports = _));
  }),
  _ = _((_, _) => {
    var _ = _();
    _.exports = function (_, _) {
      _.forEach(_, function (_, _) {
        _ !== _ &&
          _.toUpperCase() === _.toUpperCase() &&
          ((_[_] = _), delete _[_]);
      });
    };
  }),
  _ = _((_, _) => {
    var _ = _();
    function _(_, _, _, _, _) {
      (Error.call(this),
        (this.message = _),
        (this.name = `AxiosError`),
        _ && (this.code = _),
        _ && (this.config = _),
        _ && (this.request = _),
        _ && (this.response = _));
    }
    _.inherits(_, Error, {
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
    var _ = _.prototype,
      _ = {};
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
    ].forEach(function (_) {
      _[_] = {
        value: _,
      };
    }),
      Object.defineProperties(_, _),
      Object.defineProperty(_, "isAxiosError", {
        value: !0,
      }),
      (_.from = function (_, _, _, _, _, _) {
        var _ = Object.create(_);
        return (
          _.toFlatObject(_, _, function (_) {
            return _ !== Error.prototype;
          }),
          _.call(_, _.message, _, _, _, _),
          (_.name = _.name),
          _ && Object.assign(_, _),
          _
        );
      }),
      (_.exports = _));
  }),
  _ = _((_, _) => {
    _.exports = {
      silentJSONParsing: !0,
      forcedJSONParsing: !0,
      clarifyTimeoutError: !1,
    };
  }),
  _ = _((_, _) => {
    var _ = _();
    function _(_, _) {
      _ ||= new FormData();
      var _ = [];
      function _(_) {
        return _ === null
          ? ``
          : _.isDate(_)
            ? _.toISOString()
            : _.isArrayBuffer(_) || _.isTypedArray(_)
              ? typeof Blob == `function`
                ? new Blob([_])
                : Buffer.from(_)
              : _;
      }
      function _(_, _) {
        if (_.isPlainObject(_) || _.isArray(_)) {
          if (_.indexOf(_) !== -1)
            throw Error(`Circular reference detected in ` + _);
          (_.push(_),
            _.forEach(_, function (_, _) {
              if (!_.isUndefined(_)) {
                var _ = _ ? _ + `.` + _ : _,
                  _;
                if (_ && !_ && typeof _ == `object`) {
                  if (_.endsWith(_, `{}`)) _ = JSON.stringify(_);
                  else if (_.endsWith(_, `[]`) && (_ = _.toArray(_))) {
                    _.forEach(function (_) {
                      !_.isUndefined(_) && _.append(_, _(_));
                    });
                    return;
                  }
                }
                _(_, _);
              }
            }),
            _.pop());
        } else _.append(_, _(_));
      }
      return (_(_), _);
    }
    _.exports = _;
  }),
  _ = _((_, _) => {
    var _ = _();
    _.exports = function (_, _, _) {
      var _ = _.config.validateStatus;
      !_.status || !_ || _(_.status)
        ? _(_)
        : _(
            new _(
              `Request failed with status code ` + _.status,
              [_.ERR_BAD_REQUEST, _.ERR_BAD_RESPONSE][
                Math.floor(_.status / 100) - 4
              ],
              _.config,
              _.request,
              _,
            ),
          );
    };
  }),
  _ = _((_, _) => {
    var _ = _();
    _.exports = _.isStandardBrowserEnv()
      ? (function () {
          return {
            write: function (_, _, _, _, _, _) {
              var _ = [];
              (_.push(_ + `=` + encodeURIComponent(_)),
                _.isNumber(_) && _.push(`expires=` + new Date(_).toGMTString()),
                _.isString(_) && _.push(`path=` + _),
                _.isString(_) && _.push(`domain=` + _),
                _ === !0 && _.push(`secure`),
                (document.cookie = _.join(`; `)));
            },
            read: function (_) {
              var _ = document.cookie.match(
                RegExp(`(^|;\\s*)(` + _ + `)=([^;]*)`),
              );
              return _ ? decodeURIComponent(_[3]) : null;
            },
            remove: function (_) {
              this.write(_, ``, Date.now() - 864e5);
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
  _ = _((_, _) => {
    _.exports = function (_) {
      return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(_);
    };
  }),
  _ = _((_, _) => {
    _.exports = function (_, _) {
      return _ ? _.replace(/\/+$/, ``) + `/` + _.replace(/^\/+/, ``) : _;
    };
  }),
  _ = _((_, _) => {
    var _ = _(),
      _ = _();
    _.exports = function (_, _) {
      return _ && !_(_) ? _(_, _) : _;
    };
  }),
  _ = _((_, _) => {
    var _ = _(),
      _ = [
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
    _.exports = function (_) {
      var _ = {},
        _,
        _,
        _;
      return (
        _ &&
          _.forEach(
            _.split(`
`),
            function (_) {
              if (
                ((_ = _.indexOf(`:`)),
                (_ = _.trim(_.substr(0, _)).toLowerCase()),
                (_ = _.trim(_.substr(_ + 1))),
                _)
              ) {
                if (_[_] && _.indexOf(_) >= 0) return;
                _ === `set-cookie`
                  ? (_[_] = (_[_] ? _[_] : []).concat([_]))
                  : (_[_] = _[_] ? _[_] + `, ` + _ : _);
              }
            },
          ),
        _
      );
    };
  }),
  _ = _((_, _) => {
    var _ = _();
    _.exports = _.isStandardBrowserEnv()
      ? (function () {
          var _ = /(msie|trident)/i.test(navigator.userAgent),
            _ = document.createElement(`a`),
            _;
          function _(_) {
            var _ = _;
            return (
              _ && (_.setAttribute(`href`, _), (_ = _.href)),
              _.setAttribute(`href`, _),
              {
                href: _.href,
                protocol: _.protocol ? _.protocol.replace(/:$/, ``) : ``,
                host: _.host,
                search: _.search ? _.search.replace(/^\?/, ``) : ``,
                hash: _.hash ? _.hash.replace(/^#/, ``) : ``,
                hostname: _.hostname,
                port: _.port,
                pathname:
                  _.pathname.charAt(0) === `/` ? _.pathname : `/` + _.pathname,
              }
            );
          }
          return (
            (_ = _(window.location.href)),
            function (_) {
              var _ = _.isString(_) ? _(_) : _;
              return _.protocol === _.protocol && _.host === _.host;
            }
          );
        })()
      : (function () {
          return function () {
            return !0;
          };
        })();
  }),
  _ = _((_, _) => {
    var _ = _(),
      _ = _();
    function _(_) {
      (_.call(this, _ ?? `canceled`, _.ERR_CANCELED),
        (this.name = `CanceledError`));
    }
    (_.inherits(_, _, {
      __CANCEL__: !0,
    }),
      (_.exports = _));
  }),
  _ = _((_, _) => {
    _.exports = function (_) {
      var _ = /^([-+\w]{1,25})(:?\/\/|:)/.exec(_);
      return (_ && _[1]) || ``;
    };
  }),
  _ = _((_, _) => {
    var _ = _(),
      _ = _(),
      _ = _(),
      _ = _(),
      _ = _(),
      _ = _(),
      _ = _(),
      _ = _(),
      _ = _(),
      _ = _(),
      _ = _();
    _.exports = function (_) {
      return new Promise(function (_, _) {
        var _ = _.data,
          _ = _.headers,
          _ = _.responseType,
          _;
        function _() {
          (_.cancelToken && _.cancelToken.unsubscribe(_),
            _.signal && _.signal.removeEventListener(`abort`, _));
        }
        _.isFormData(_) && _.isStandardBrowserEnv() && delete _[`Content-Type`];
        var _ = new XMLHttpRequest();
        if (_.auth) {
          var _ = _.auth.username || ``,
            _ = _.auth.password
              ? unescape(encodeURIComponent(_.auth.password))
              : ``;
          _.Authorization = `Basic ` + btoa(_ + `:` + _);
        }
        var _ = _(_.baseURL, _.url);
        (_.open(_.method.toUpperCase(), _(_, _.params, _.paramsSerializer), !0),
          (_.timeout = _.timeout));
        function _() {
          if (_) {
            var _ =
              `getAllResponseHeaders` in _
                ? _(_.getAllResponseHeaders())
                : null;
            (_(
              function (_) {
                (_(_), _());
              },
              function (_) {
                (_(_), _());
              },
              {
                data:
                  !_ || _ === `text` || _ === `json`
                    ? _.responseText
                    : _.response,
                status: _.status,
                statusText: _.statusText,
                headers: _,
                config: _,
                request: _,
              },
            ),
              (_ = null));
          }
        }
        if (
          (`onloadend` in _
            ? (_.onloadend = _)
            : (_.onreadystatechange = function () {
                _ &&
                  _.readyState === 4 &&
                  (_.status !== 0 ||
                    (_.responseURL && _.responseURL.indexOf(`file:`) === 0)) &&
                  setTimeout(_);
              }),
          (_.onabort = function () {
            _ &&= (_(new _(`Request aborted`, _.ECONNABORTED, _, _)), null);
          }),
          (_.onerror = function () {
            (_(new _(`Network Error`, _.ERR_NETWORK, _, _, _)), (_ = null));
          }),
          (_.ontimeout = function () {
            var _ = _.timeout
                ? `timeout of ` + _.timeout + `ms exceeded`
                : `timeout exceeded`,
              _ = _.transitional || _;
            (_.timeoutErrorMessage && (_ = _.timeoutErrorMessage),
              _(
                new _(
                  _,
                  _.clarifyTimeoutError ? _.ETIMEDOUT : _.ECONNABORTED,
                  _,
                  _,
                ),
              ),
              (_ = null));
          }),
          _.isStandardBrowserEnv())
        ) {
          var _ =
            (_.withCredentials || _(_)) && _.xsrfCookieName
              ? _.read(_.xsrfCookieName)
              : void 0;
          _ && (_[_.xsrfHeaderName] = _);
        }
        (`setRequestHeader` in _ &&
          _.forEach(_, function (_, _) {
            _ === void 0 && _.toLowerCase() === `content-type`
              ? delete _[_]
              : _.setRequestHeader(_, _);
          }),
          _.isUndefined(_.withCredentials) ||
            (_.withCredentials = !!_.withCredentials),
          _ && _ !== `json` && (_.responseType = _.responseType),
          typeof _.onDownloadProgress == `function` &&
            _.addEventListener(`progress`, _.onDownloadProgress),
          typeof _.onUploadProgress == `function` &&
            _.upload &&
            _.upload.addEventListener(`progress`, _.onUploadProgress),
          (_.cancelToken || _.signal) &&
            ((_ = function (_) {
              _ &&= (_(!_ || (_ && _.type) ? new _() : _), _.abort(), null);
            }),
            _.cancelToken && _.cancelToken.subscribe(_),
            _.signal &&
              (_.signal.aborted ? _() : _.signal.addEventListener(`abort`, _))),
          (_ ||= null));
        var _ = _(_);
        _ && [`http`, `https`, `file`].indexOf(_) === -1
          ? _(new _(`Unsupported protocol ` + _ + `:`, _.ERR_BAD_REQUEST, _))
          : _.send(_);
      });
    };
  }),
  _ = _((_, _) => {
    _.exports = null;
  }),
  _ = _((_, _) => {
    var _ = _(),
      _ = _(),
      _ = _(),
      _ = _(),
      _ = _(),
      _ = {
        "Content-Type": `application/x-www-form-urlencoded`,
      };
    function _(_, _) {
      !_.isUndefined(_) &&
        _.isUndefined(_[`Content-Type`]) &&
        (_[`Content-Type`] = _);
    }
    function _() {
      var _;
      return (
        (typeof XMLHttpRequest < `u` ||
          (typeof process < `u` &&
            Object.prototype.toString.call(process) === `[object process]`)) &&
          (_ = _()),
        _
      );
    }
    function _(_, _, _) {
      if (_.isString(_))
        try {
          return ((_ || JSON.parse)(_), _.trim(_));
        } catch (_) {
          if (_.name !== `SyntaxError`) throw _;
        }
      return (_ || JSON.stringify)(_);
    }
    var _ = {
      transitional: _,
      adapter: _(),
      transformRequest: [
        function (_, _) {
          if (
            (_(_, `Accept`),
            _(_, `Content-Type`),
            _.isFormData(_) ||
              _.isArrayBuffer(_) ||
              _.isBuffer(_) ||
              _.isStream(_) ||
              _.isFile(_) ||
              _.isBlob(_))
          )
            return _;
          if (_.isArrayBufferView(_)) return _.buffer;
          if (_.isURLSearchParams(_))
            return (
              _(_, `application/x-www-form-urlencoded;charset=utf-8`),
              _.toString()
            );
          var _ = _.isObject(_),
            _ = _ && _[`Content-Type`],
            _;
          if ((_ = _.isFileList(_)) || (_ && _ === `multipart/form-data`)) {
            var _ = this.env && this.env.FormData;
            return _(
              _
                ? {
                    "files[]": _,
                  }
                : _,
              _ && new _(),
            );
          }
          return _ || _ === `application/json`
            ? (_(_, `application/json`), _(_))
            : _;
        },
      ],
      transformResponse: [
        function (_) {
          var _ = this.transitional || _.transitional,
            _ = _ && _.silentJSONParsing,
            _ = _ && _.forcedJSONParsing,
            _ = !_ && this.responseType === `json`;
          if (_ || (_ && _.isString(_) && _.length))
            try {
              return JSON.parse(_);
            } catch (_) {
              if (_)
                throw _.name === `SyntaxError`
                  ? _.from(_, _.ERR_BAD_RESPONSE, this, null, this.response)
                  : _;
            }
          return _;
        },
      ],
      timeout: 0,
      xsrfCookieName: `XSRF-TOKEN`,
      xsrfHeaderName: `X-XSRF-TOKEN`,
      maxContentLength: -1,
      maxBodyLength: -1,
      env: {
        FormData: _(),
      },
      validateStatus: function (_) {
        return _ >= 200 && _ < 300;
      },
      headers: {
        common: {
          Accept: `application/json, text/plain, */*`,
        },
      },
    };
    (_.forEach([`delete`, `get`, `head`], function (_) {
      _.headers[_] = {};
    }),
      _.forEach([`post`, `put`, `patch`], function (_) {
        _.headers[_] = _.merge(_);
      }),
      (_.exports = _));
  }),
  _ = _((_, _) => {
    var _ = _(),
      _ = _();
    _.exports = function (_, _, _) {
      var _ = this || _;
      return (
        _.forEach(_, function (_) {
          _ = _.call(_, _, _);
        }),
        _
      );
    };
  }),
  _ = _((_, _) => {
    _.exports = function (_) {
      return !!(_ && _.__CANCEL__);
    };
  }),
  _ = _((_, _) => {
    var _ = _(),
      _ = _(),
      _ = _(),
      _ = _(),
      _ = _();
    function _(_) {
      if (
        (_.cancelToken && _.cancelToken.throwIfRequested(),
        _.signal && _.signal.aborted)
      )
        throw new _();
    }
    _.exports = function (_) {
      return (
        _(_),
        (_.headers = _.headers || {}),
        (_.data = _.call(_, _.data, _.headers, _.transformRequest)),
        (_.headers = _.merge(
          _.headers.common || {},
          _.headers[_.method] || {},
          _.headers,
        )),
        _.forEach(
          [`delete`, `get`, `head`, `post`, `put`, `patch`, `common`],
          function (_) {
            delete _.headers[_];
          },
        ),
        (_.adapter || _.adapter)(_).then(
          function (_) {
            return (
              _(_),
              (_.data = _.call(_, _.data, _.headers, _.transformResponse)),
              _
            );
          },
          function (_) {
            return (
              _(_) ||
                (_(_),
                _ &&
                  _.response &&
                  (_.response.data = _.call(
                    _,
                    _.response.data,
                    _.response.headers,
                    _.transformResponse,
                  ))),
              Promise.reject(_)
            );
          },
        )
      );
    };
  }),
  _ = _((_, _) => {
    var _ = _();
    _.exports = function (_, _) {
      _ ||= {};
      var _ = {};
      function _(_, _) {
        return _.isPlainObject(_) && _.isPlainObject(_)
          ? _.merge(_, _)
          : _.isPlainObject(_)
            ? _.merge({}, _)
            : _.isArray(_)
              ? _.slice()
              : _;
      }
      function _(_) {
        if (!_.isUndefined(_[_])) return _(_[_], _[_]);
        if (!_.isUndefined(_[_])) return _(void 0, _[_]);
      }
      function _(_) {
        if (!_.isUndefined(_[_])) return _(void 0, _[_]);
      }
      function _(_) {
        if (!_.isUndefined(_[_])) return _(void 0, _[_]);
        if (!_.isUndefined(_[_])) return _(void 0, _[_]);
      }
      function _(_) {
        if (_ in _) return _(_[_], _[_]);
        if (_ in _) return _(void 0, _[_]);
      }
      var _ = {
        url: _,
        method: _,
        data: _,
        baseURL: _,
        transformRequest: _,
        transformResponse: _,
        paramsSerializer: _,
        timeout: _,
        timeoutMessage: _,
        withCredentials: _,
        adapter: _,
        responseType: _,
        xsrfCookieName: _,
        xsrfHeaderName: _,
        onUploadProgress: _,
        onDownloadProgress: _,
        decompress: _,
        maxContentLength: _,
        maxBodyLength: _,
        beforeRedirect: _,
        transport: _,
        httpAgent: _,
        httpsAgent: _,
        cancelToken: _,
        socketPath: _,
        responseEncoding: _,
        validateStatus: _,
      };
      return (
        _.forEach(Object.keys(_).concat(Object.keys(_)), function (_) {
          var _ = _[_] || _,
            _ = _(_);
          (_.isUndefined(_) && _ !== _) || (_[_] = _);
        }),
        _
      );
    };
  }),
  _ = _((_, _) => {
    _.exports = {
      version: `0.27.2`,
    };
  }),
  _ = _((_, _) => {
    var _ = _().version,
      _ = _(),
      _ = {};
    [`object`, `boolean`, `number`, `function`, `string`, `symbol`].forEach(
      function (_, _) {
        _[_] = function (_) {
          return typeof _ === _ || `a` + (_ < 1 ? `n ` : ` `) + _;
        };
      },
    );
    var _ = {};
    _.transitional = function (_, _, _) {
      function _(_, _) {
        return (
          `[Axios v` +
          _ +
          `] Transitional option '` +
          _ +
          `'` +
          _ +
          (_ ? `. ` + _ : ``)
        );
      }
      return function (_, _, _) {
        if (_ === !1)
          throw new _(
            _(_, ` has been removed` + (_ ? ` in ` + _ : ``)),
            _.ERR_DEPRECATED,
          );
        return (
          _ &&
            !_[_] &&
            ((_[_] = !0),
            console.warn(
              _(
                _,
                ` has been deprecated since v` +
                  _ +
                  ` and will be removed in the near future`,
              ),
            )),
          !_ || _(_, _, _)
        );
      };
    };
    function _(_, _, _) {
      if (typeof _ != `object`)
        throw new _(`options must be an object`, _.ERR_BAD_OPTION_VALUE);
      for (var _ = Object.keys(_), _ = _.length; _-- > 0;) {
        var _ = _[_],
          _ = _[_];
        if (_) {
          var _ = _[_],
            _ = _ === void 0 || _(_, _, _);
          if (_ !== !0)
            throw new _(
              `option ` + _ + ` must be ` + _,
              _.ERR_BAD_OPTION_VALUE,
            );
        } else if (_ !== !0)
          throw new _(`Unknown option ` + _, _.ERR_BAD_OPTION);
      }
    }
    _.exports = {
      assertOptions: _,
      validators: _,
    };
  }),
  _ = _((_, _) => {
    var _ = _(),
      _ = _(),
      _ = _(),
      _ = _(),
      _ = _(),
      _ = _(),
      _ = _(),
      _ = _.validators;
    function _(_) {
      ((this.defaults = _),
        (this.interceptors = {
          request: new _(),
          response: new _(),
        }));
    }
    ((_.prototype.request = function (_, _) {
      (typeof _ == `string` ? ((_ ||= {}), (_.url = _)) : (_ = _ || {}),
        (_ = _(this.defaults, _)),
        _.method
          ? (_.method = _.method.toLowerCase())
          : this.defaults.method
            ? (_.method = this.defaults.method.toLowerCase())
            : (_.method = `get`));
      var _ = _.transitional;
      _ !== void 0 &&
        _.assertOptions(
          _,
          {
            silentJSONParsing: _.transitional(_.boolean),
            forcedJSONParsing: _.transitional(_.boolean),
            clarifyTimeoutError: _.transitional(_.boolean),
          },
          !1,
        );
      var _ = [],
        _ = !0;
      this.interceptors.request.forEach(function (_) {
        (typeof _.runWhen != `function` || _.runWhen(_) !== !1) &&
          ((_ &&= _.synchronous), _.unshift(_.fulfilled, _.rejected));
      });
      var _ = [];
      this.interceptors.response.forEach(function (_) {
        _.push(_.fulfilled, _.rejected);
      });
      var _;
      if (!_) {
        var _ = [_, void 0];
        for (
          Array.prototype.unshift.apply(_, _),
            _ = _.concat(_),
            _ = Promise.resolve(_);
          _.length;
        )
          _ = _.then(_.shift(), _.shift());
        return _;
      }
      for (var _ = _; _.length;) {
        var _ = _.shift(),
          _ = _.shift();
        try {
          _ = _(_);
        } catch (_) {
          _(_);
          break;
        }
      }
      try {
        _ = _(_);
      } catch (_) {
        return Promise.reject(_);
      }
      for (; _.length;) _ = _.then(_.shift(), _.shift());
      return _;
    }),
      (_.prototype.getUri = function (_) {
        return (
          (_ = _(this.defaults, _)),
          _(_(_.baseURL, _.url), _.params, _.paramsSerializer)
        );
      }),
      _.forEach([`delete`, `get`, `head`, `options`], function (_) {
        _.prototype[_] = function (_, _) {
          return this.request(
            _(_ || {}, {
              method: _,
              url: _,
              data: (_ || {}).data,
            }),
          );
        };
      }),
      _.forEach([`post`, `put`, `patch`], function (_) {
        function _(_) {
          return function (_, _, _) {
            return this.request(
              _(_ || {}, {
                method: _,
                headers: _
                  ? {
                      "Content-Type": `multipart/form-data`,
                    }
                  : {},
                url: _,
                data: _,
              }),
            );
          };
        }
        ((_.prototype[_] = _()), (_.prototype[_ + `Form`] = _(!0)));
      }),
      (_.exports = _));
  }),
  _ = _((_, _) => {
    var _ = _();
    function _(_) {
      if (typeof _ != `function`)
        throw TypeError(`executor must be a function.`);
      var _;
      this.promise = new Promise(function (_) {
        _ = _;
      });
      var _ = this;
      (this.promise.then(function (_) {
        if (_._listeners) {
          var _,
            _ = _._listeners.length;
          for (_ = 0; _ < _; _++) _._listeners[_](_);
          _._listeners = null;
        }
      }),
        (this.promise.then = function (_) {
          var _,
            _ = new Promise(function (_) {
              (_.subscribe(_), (_ = _));
            }).then(_);
          return (
            (_.cancel = function () {
              _.unsubscribe(_);
            }),
            _
          );
        }),
        _(function (_) {
          _.reason || ((_.reason = new _(_)), _(_.reason));
        }));
    }
    ((_.prototype.throwIfRequested = function () {
      if (this.reason) throw this.reason;
    }),
      (_.prototype.subscribe = function (_) {
        this.reason
          ? _(this.reason)
          : this._listeners
            ? this._listeners.push(_)
            : (this._listeners = [_]);
      }),
      (_.prototype.unsubscribe = function (_) {
        if (this._listeners) {
          var _ = this._listeners.indexOf(_);
          _ !== -1 && this._listeners.splice(_, 1);
        }
      }),
      (_.source = function () {
        var _;
        return {
          token: new _(function (_) {
            _ = _;
          }),
          cancel: _,
        };
      }),
      (_.exports = _));
  }),
  _ = _((_, _) => {
    _.exports = function (_) {
      return function (_) {
        return _.apply(null, _);
      };
    };
  }),
  _ = _((_, _) => {
    var _ = _();
    _.exports = function (_) {
      return _.isObject(_) && _.isAxiosError === !0;
    };
  }),
  _ = _((_, _) => {
    var _ = _(),
      _ = _(),
      _ = _(),
      _ = _(),
      _ = _();
    function _(_) {
      var _ = new _(_),
        _ = _(_.prototype.request, _);
      return (
        _.extend(_, _.prototype, _),
        _.extend(_, _),
        (_.create = function (_) {
          return _(_(_, _));
        }),
        _
      );
    }
    var _ = _(_);
    ((_.Axios = _),
      (_.CanceledError = _()),
      (_.CancelToken = _()),
      (_.isCancel = _()),
      (_.VERSION = _().version),
      (_.toFormData = _()),
      (_.AxiosError = _()),
      (_.Cancel = _.CanceledError),
      (_.all = function (_) {
        return Promise.all(_);
      }),
      (_.spread = _()),
      (_.isAxiosError = _()),
      (_.exports = _),
      (_.exports.default = _));
  });
(_((_, _) => {
  _.exports = _();
})(),
  `VALVE_PUBLIC_PATH` in window
    ? (globalThis.__webpack_public_path__ = window.VALVE_PUBLIC_PATH)
    : console.error(
        `VALVE_PUBLIC_PATH not defined; check for a call to CHTMLHelpers::WebpackConfigScriptlet`,
      ),
  Array.from(new Set([123]))[0] !== 123 &&
    console.error(`Should not include prototypejs.`));
var _ = new _(),
  _ = [`main`, `oldgods`, `cityneversleeps`];
document.addEventListener(`DOMContentLoaded`, async function () {
  (_(`application_config`), _(), await _(_.LANGUAGE), _.Init());
});
async function _(_) {
  let [_] = await Promise.all([
      Promise.all(
        _.map((_) =>
          _(
            Object.assign({
              "../localization/cityneversleeps_english.json": () =>
                _(() => import(`./chunk~0c6408a28e.js`), [], import.meta.url),
              "../localization/main_english.json": () =>
                _(() => import(`./chunk~fbc9faf024.js`), [], import.meta.url),
              "../localization/oldgods_english.json": () =>
                _(() => import(`./chunk~dfe6d2e843.js`), [], import.meta.url),
            }),
            `../localization/${_}_${_}.json`,
            3,
          ),
        ),
      ),
      _.Ready(),
    ]),
    _ = {};
  for (let _ of _)
    _ = {
      ..._,
      ..._,
    };
  let _ = _.GetLanguageFallback(_);
  if (_ !== _) {
    let _ = await Promise.all([
        ..._.map((_) =>
          _(
            Object.assign({
              "../localization/cityneversleeps_english.json": () =>
                _(() => import(`./chunk~0c6408a28e.js`), [], import.meta.url),
              "../localization/main_english.json": () =>
                _(() => import(`./chunk~fbc9faf024.js`), [], import.meta.url),
              "../localization/oldgods_english.json": () =>
                _(() => import(`./chunk~dfe6d2e843.js`), [], import.meta.url),
            }),
            `../localization/${_}_${_}.json`,
            3,
          ),
        ),
      ]),
      _ = {};
    for (let _ of _)
      _ = {
        ..._,
        ..._,
      };
    _.InitFromObjects(_, _);
  } else _.InitFromObjects(_, null);
}
export { _ as g_App };
