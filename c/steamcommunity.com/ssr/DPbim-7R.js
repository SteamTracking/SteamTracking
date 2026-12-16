var _ = _(_(), 1),
  _ = _(_(), 1),
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.property_id || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            property_id: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            float_min: {
              _: 2,
              _: _.readFloat,
              _: _.writeFloat,
            },
            float_max: {
              _: 3,
              _: _.readFloat,
              _: _.writeFloat,
            },
            int_min: {
              _: 4,
              _: _.readInt64String,
              _: _.writeInt64String,
            },
            int_max: {
              _: 5,
              _: _.readInt64String,
              _: _.writeInt64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `AssetPropertyFilter`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.webcookie || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            webcookie: {
              _: 1,
              _: _.readString,
              _: _.writeString,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CEconMarket_IsMarketplaceAllowed_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.allowed || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            allowed: {
              _: 1,
              _: _.readBool,
              _: _.writeBool,
            },
            reason: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            allowed_at_time: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
            steamguard_required_days: {
              _: 4,
              _: _.readUint32,
              _: _.writeUint32,
            },
            forms_requested: {
              _: 7,
              _: _.readBool,
              _: _.writeBool,
            },
            forms_require_verification: {
              _: 8,
              _: _.readBool,
              _: _.writeBool,
            },
            new_device_cooldown_days: {
              _: 9,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CEconMarket_IsMarketplaceAllowed_Response`;
    }
  },
  _;
(function (_) {
  function _(_, _, _) {
    return _.SendMsg(`EconMarket.IsMarketplaceAllowed#1`, _(_, _, _), _, {
      ePrivilege: 1,
    });
  }
  _.IsMarketplaceAllowed = _;
})((_ ||= {}));
var _ = _(),
  _ = {
    resultsView: `grid`,
    priceTimeScale: `month`,
    searchSort: 0,
    homeMyOrders: !0,
    homeMyListingsCount: `15`,
    homeMyBuyOrdersCount: `15`,
    listsPageSize: `50`,
  },
  _ = (0, _.createContext)({
    prefs: _,
    onChange: () =>
      console.error(
        `Cannot update market display preferences. Missing provider.`,
      ),
  });
function _(_) {
  let { prefs: _, onChange: _, children: _ } = _,
    _ = (0, _.useRef)(_);
  _.current = _;
  let _ = (0, _.useMemo)(
      () => ({
        ..._,
        ..._,
      }),
      [_],
    ),
    _ = (0, _.useCallback)(
      (_) => {
        let _ = (_) => {
          let _ = {
            ..._,
          };
          for (let [_, _] of Object.entries(_)) _[_] === _ && delete _[_];
          return _;
        };
        _(
          typeof _ == `function`
            ? (_) => {
                let _ = _({
                  ..._,
                  ..._,
                });
                return _(_);
              }
            : _,
        );
      },
      [_],
    ),
    _ = (0, _.useMemo)(
      () => ({
        prefs: _,
        onChange: _,
      }),
      [_, _],
    );
  return (0, _.jsx)(_, {
    value: _,
    children: _,
  });
}
function _() {
  let { prefs: _, onChange: _ } = (0, _.useContext)(_);
  return [_, _];
}
function _(_) {
  let [_, _] = _();
  return [
    _[_],
    (0, _.useCallback)(
      (_) =>
        _((_) => ({
          ..._,
          [_]: _,
        })),
      [_, _],
    ),
  ];
}
function _(_) {
  return _ instanceof _ ? _.eResult == 84 : _ instanceof _ && _.status == 429;
}
function _(_, _) {
  return _ || _(_) ? !1 : _ < 3;
}
function _(_, _) {
  return _ == 84
    ? `#Error_TooManyRequests_Description`
    : _ == 10
      ? `#Error_Busy_Description`
      : _;
}
function _(_, _) {
  return _(_)
    ? `#Error_TooManyRequests_Description`
    : _(_ instanceof _ ? _.eResult : void 0, _);
}
