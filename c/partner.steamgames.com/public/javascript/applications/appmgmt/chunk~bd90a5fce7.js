import { _, _, _, _, _ } from "./chunk~de7f2df91c.js";
import { _, _, _, _ } from "./chunk~25a6634263.js";
var _ = _(_(), 1),
  _ = _();
function _() {
  return _.createRef();
}
var _ = _(`div`, {
    bDOMElementFocusByDefault: !1,
  }),
  _ = _(`button`, {
    bActivateByDefault: (_) => _.type === `submit`,
  }),
  _ = _(`a`, {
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
  }),
  _ = _(`input`),
  _ = _(`textarea`);
(_(`img`, {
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
  }));
var _ = _(`summary`, {
  bActivateByDefault: !0,
});
_(`details`, {
  bFocusableByDefault: !1,
});
function _(_, _, _ = !1) {
  _.useEffect(() => {
    let _ = _.current;
    _ && (_ ? _.Activate(_) : _.Deactivate());
  }, [_, _, _]);
}
function _(_) {
  return function (_) {
    return (0, _.jsx)(_, {
      children: (0, _.jsx)(_, {
        ..._,
      }),
    });
  };
}
var _ = class extends _.Component {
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
