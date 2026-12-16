/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  A as e,
  At as t,
  cn as n,
  kt as r,
  vt as i,
} from "./chunk~de7f2df91c.js";
import { Ot as a, _ as o, l as s, u as c } from "./chunk~25a6634263.js";
var l = n(t(), 1),
  u = i();
function d() {
  return l.createRef();
}
var f = s(`div`, { bDOMElementFocusByDefault: !1 }),
  p = s(`button`, { bActivateByDefault: (e) => e.type === `submit` }),
  m = s(`a`, { bActivateByDefault: !0, bDOMElementFocusByDefault: !1 }),
  h = l.forwardRef(function (e, t) {
    let { href: n = `#`, ...r } = e;
    return (0, u.jsx)(m, { ref: t, href: n, ...r });
  }),
  g = c(`input`),
  _ = c(`textarea`);
(s(`img`, { bDOMElementFocusByDefault: !1 }),
  s(`label`, { bActivateByDefault: !0, bDOMElementFocusByDefault: !1 }),
  s(`section`, { bFocusableByDefault: !1 }),
  s(`form`, { bFocusableByDefault: !1 }));
var v = s(`summary`, { bActivateByDefault: !0 });
s(`details`, { bFocusableByDefault: !1 });
function y(e, t, n = !1) {
  l.useEffect(() => {
    let r = e.current;
    r && (t ? r.Activate(n) : r.Deactivate());
  }, [t, n, e]);
}
function b(e) {
  return function (t) {
    return (0, u.jsx)(x, { children: (0, u.jsx)(e, { ...t }) });
  };
}
var x = class extends l.Component {
  state = {};
  constructor(e) {
    (super(e), (this.state.lastErrorKey = e.errorKey));
  }
  componentDidCatch(e, t) {
    (r()
      .ReportError(e, { strComponentStack: t.componentStack || void 0 })
      .then((e) => e && this.setState({ identifierHash: e.identifierHash })),
      this.setState({
        error: { error: e, info: t },
        lastErrorKey: this.props.errorKey,
      }));
  }
  Reset() {
    this.setState({ error: void 0 });
  }
  render() {
    let { children: e, fallback: t, errorKey: n } = this.props,
      { error: i, identifierHash: a, lastErrorKey: o } = this.state;
    return i && n == o
      ? t === void 0
        ? r().reporting_enabled
          ? (0, u.jsx)(C, {
              error: i,
              identifierHash: a,
              store: r(),
              onRefresh: this.Reset,
            })
          : (0, u.jsx)(S, { error: i, onDismiss: this.Reset })
        : typeof t == `function`
          ? t(i.error)
          : t
      : e || null;
  }
};
e([a], x.prototype, `Reset`, null);
var S = ({ error: e, onDismiss: t }) => {
    let n = e.error ? e.error.stack : `Stack missing`,
      r = e.info ? e.info.componentStack : ``,
      i = (e.error && e.error.message) || `unknown error`;
    return (0, u.jsxs)(T, {
      children: [
        (0, u.jsxs)(E, { children: [`Error: "`, i, `"`] }),
        `\xA0\xA0\xA0`,
        (0, u.jsx)(w, { onClick: t, children: `(x) Dismiss` }),
        (0, u.jsx)(`br`, {}),
        (0, u.jsx)(D, { children: n }),
        (0, u.jsxs)(D, {
          children: [`The error occurred while rendering:`, r],
        }),
      ],
    });
  },
  C = (e) => {
    let { error: t, onRefresh: n, identifierHash: r, store: i } = e,
      a = (t.error && t.error.message) || `unknown error`,
      o = `${i.product}_${i.version}_${r}`;
    return (0, u.jsxs)(T, {
      children: [
        (0, u.jsxs)(E, {
          children: [
            `Something went wrong while displaying this content. `,
            (0, u.jsx)(w, { onClick: n, children: `Refresh` }),
          ],
        }),
        (0, u.jsxs)(D, { children: [`Error Reference: `, o] }),
        (0, u.jsx)(D, { children: a }),
      ],
    });
  },
  w = ({ onClick: e, children: t }) => {
    let n = l.useRef(null),
      r = o();
    return (
      l.useEffect(() => {
        let e = n.current;
        r && e && !e.NavTree().GetLastFocusedNode() && e.TakeFocus();
      }, [r]),
      (0, u.jsx)(h, {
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
  T = ({ children: e }) =>
    (0, u.jsx)(`div`, {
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
  E = ({ children: e }) =>
    (0, u.jsx)(`h1`, {
      style: {
        fontSize: `20px`,
        display: `inline-block`,
        marginTop: `15px`,
        userSelect: `auto`,
      },
      children: e,
    }),
  D = ({ children: e }) =>
    (0, u.jsx)(`pre`, {
      style: { marginTop: `15px`, opacity: 0.7, userSelect: `auto` },
      children: e,
    });
export {
  p as a,
  _ as c,
  h as i,
  v as l,
  b as n,
  f as o,
  d as r,
  g as s,
  x as t,
  y as u,
};
