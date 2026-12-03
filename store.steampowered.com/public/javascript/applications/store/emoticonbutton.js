/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, Mt as n, c as r, dt as i } from "./chunk~01cfc309bf.js";
import {
  a,
  c as o,
  d as s,
  f as c,
  h as l,
  l as ee,
  m as te,
  o as u,
  p as d,
  s as f,
  u as ne,
} from "./chunk~a19d1add1e.js";
import { n as p } from "./chunk~a7c5e71e12.js";
import { t as re } from "./chunk~e3c69795ea.js";
import {
  Br as m,
  Fl as h,
  Gc as g,
  K as _,
  Rc as v,
  Rr as ie,
  Xb as y,
  Zr as b,
  cr as ae,
  fb as x,
  jr as S,
  rS as oe,
  sb as C,
  xl as se,
  xx as w,
} from "./main.js";
var T = e(t());
function E(e, t, n = !1) {
  return `${e}economy/sticker${n ? `static` : ``}/${encodeURIComponent(t)}`;
}
var ce = `_6Ymd3Ej4NCU-`,
  le = `nnMTzvpAu6Y-`,
  ue = `plDm7MqblvA-`,
  de = `_0SYoz2hcxOY-`,
  fe = `_6gRC1q99lWw-`,
  pe = `a1l1nhz8GFU-`,
  me = `wfpm6FahiQY-`,
  he = `G30RxXBSXck-`,
  ge = `Mw7bdt52AuY-`,
  _e = `_0ZS8IEfJKto-`,
  ve = `R-BER3-p7c8-`,
  ye = `nCS2TzxRijY-`,
  D = i(),
  O = class extends T.Component {
    constructor(e) {
      (super(e), (this.state = { activeIndex: e.initialActiveIndex || 0 }));
    }
    render() {
      let { config: e } = this.props,
        { activeIndex: t } = this.state,
        n = e[t],
        r = n ? n.renderContent() : null,
        i = e.length > 1,
        a = i
          ? ({ detail: { button: t } }) => {
              t === h.BUMPER_LEFT
                ? this.setState({
                    activeIndex: Math.max(0, this.state.activeIndex - 1),
                  })
                : t === h.BUMPER_RIGHT &&
                  this.setState({
                    activeIndex: Math.min(
                      e.length - 1,
                      this.state.activeIndex + 1,
                    ),
                  });
            }
          : void 0;
      return (0, D.jsxs)(g, {
        className: ce,
        onButtonDown: a,
        children: [i && (0, D.jsx)(be, { children: this.RenderTabs() }), r],
      });
    }
    RenderTabs() {
      return this.props.config.map(({ renderTab: e }, t) => {
        let n = this.state.activeIndex === t;
        return (0, D.jsx)(
          xe,
          {
            active: n,
            onClick: () => this.setState({ activeIndex: t }),
            children: e(n),
          },
          t,
        );
      });
    }
  };
function be(e) {
  return (0, D.jsx)(g, {
    className: le,
    "flow-children": `row`,
    children: e.children,
  });
}
function k(e) {
  return (0, D.jsx)(`div`, { className: pe, children: e.children });
}
function xe(e) {
  let { active: t, children: n, onClick: r } = e;
  return (0, D.jsx)(g, {
    className: v(ue, t && `f-iRFuUHuSo-`),
    focusClassName: de,
    onActivate: r,
    children: (0, D.jsx)(`div`, {
      className: v(fe, t && `f-iRFuUHuSo-`),
      children: n,
    }),
  });
}
function A(e) {
  let {
      items: t,
      renderItem: n,
      onItemSelect: r,
      keyExtractor: i,
      renderEmpty: a,
    } = e,
    o = t.map((e, a) =>
      (0, D.jsx)(
        g,
        {
          className: he,
          onActivate: () => r(t[a]),
          autoFocus: a === 0,
          focusClassName: de,
          children: n(t[a]),
        },
        i(e),
      ),
    );
  return (
    t.length === 0 && a && (o = a()),
    (0, D.jsx)(g, { "flow-children": `grid`, className: me, children: o })
  );
}
function j(e) {
  let { title: t, onFilterChange: n, filter: r, onSubmit: i, ...a } = e;
  return (0, D.jsxs)(D.Fragment, {
    children: [
      (0, D.jsx)(k, {
        children: (0, D.jsx)(N, {
          title: t,
          children: (0, D.jsx)(A, { ...a }),
        }),
      }),
      (0, D.jsx)(P, { value: r, onChange: n, onSubmit: i }),
    ],
  });
}
function M(e) {
  let { onFilterChange: t, filter: n, sections: r, title: i } = e;
  return (0, D.jsxs)(D.Fragment, {
    children: [
      (0, D.jsxs)(k, {
        children: [
          i && (0, D.jsx)(`div`, { className: `Zcgr0x6gQMc-`, children: i }),
          r.map(({ title: e, ...t }) =>
            (0, D.jsx)(N, { title: e, children: (0, D.jsx)(A, { ...t }) }, e),
          ),
        ],
      }),
      (0, D.jsx)(P, { value: n, onChange: t }),
    ],
  });
}
function N(e) {
  return (0, D.jsxs)(`div`, {
    className: void 0,
    children: [
      (0, D.jsx)(`div`, { className: ge, children: e.title }),
      (0, D.jsx)(`div`, { className: void 0, children: e.children }),
    ],
  });
}
function P(e) {
  let { value: t, onChange: n, onSubmit: r } = e;
  return (0, D.jsx)(`div`, {
    className: _e,
    children: (0, D.jsx)(ae, {
      type: `text`,
      placeholder: C(`#AddonPicker_Search`),
      className: ve,
      value: t,
      onChange: (e) => n(e.target.value),
      onSubmit: r,
    }),
  });
}
function F(e) {
  let { className: t, ...n } = e;
  return (0, D.jsx)(`div`, { className: v(t, ye), ...n });
}
var I = 1e3;
function L(e) {
  return e.recent_emoticons;
}
function R(e) {
  return e.recent_stickers;
}
function z(e) {
  return L(e).length + R(e).length > 0;
}
function Se(e) {
  let [t, r] = (0, T.useState)(e.is_initialized);
  return (
    (0, T.useEffect)(() => {
      if (!e.is_initialized) {
        e.UpdateEmoticonList();
        let t = n(
          () => e.is_initialized,
          () => r(e.is_initialized),
        );
        return () => t();
      }
      return () => {};
    }, [e]),
    t
  );
}
var Ce = r((e) => {
    let {
      emoticonStore: t,
      roomEffectSettings: n,
      strFlairGroupID: r,
      onEmoticonSelected: i,
      onRoomEffectSelected: a,
      onStickerSelected: o,
    } = e;
    Se(t);
    let s = [];
    return (
      z(t) &&
        s.push({
          renderTab: (e) =>
            (0, D.jsx)(`span`, {
              title: C(`#AddonPicker_RecentlyUsed`),
              className: v(d, f, e && void 0),
              children: (0, D.jsx)(je, {}),
            }),
          renderContent: () =>
            (0, D.jsx)(V, {
              store: t,
              onEmoticonSelect: (e) => i(e.name),
              onStickerSelect: (e) => o(e.name),
              flairGroupID: r,
            }),
        }),
      (0, D.jsx)(m, {
        children: (0, D.jsx)(O, {
          config: [
            ...s,
            {
              renderTab: (e) =>
                (0, D.jsx)(`span`, {
                  title: C(`#AddonPicker_Emoticons`),
                  className: v(d, e && void 0),
                  children: (0, D.jsx)(Z, {}),
                }),
              renderContent: () =>
                (0, D.jsx)(H, {
                  store: t,
                  onItemSelect: (e) => i(e.name),
                  flairGroupID: r,
                }),
            },
            {
              renderTab: (e) =>
                (0, D.jsx)(`span`, {
                  title: C(`#AddonPicker_Stickers`),
                  className: v(d, e && void 0),
                  children: (0, D.jsx)(X, {}),
                }),
              renderContent: () =>
                (0, D.jsx)(W, { store: t, onItemSelect: (e) => o(e.name) }),
            },
            {
              renderTab: (e) =>
                (0, D.jsx)(`span`, {
                  title: C(`#AddonPicker_RoomEffects`),
                  className: v(d, e && void 0),
                  children: (0, D.jsx)(Ae, {}),
                }),
              renderContent: () =>
                (0, D.jsx)(Ee, {
                  store: t,
                  effectSettings: n,
                  onItemSelect: (e) => a(e.name),
                }),
            },
          ],
        }),
      })
    );
  }),
  B = class extends T.Component {
    m_disposeEmoticonStore;
    constructor(e) {
      (super(e), (this.state = { strSearchText: `` }));
      let t = this.props.emoticonStore;
      t.is_initialized ||
        (t.UpdateEmoticonList(),
        (this.m_disposeEmoticonStore = n(
          () => t.is_initialized,
          () => this.forceUpdate(),
        )));
    }
    componentWillUnmount() {
      this.m_disposeEmoticonStore && this.m_disposeEmoticonStore();
    }
    render() {
      let {
          emoticonStore: e,
          onEmoticonSelected: t,
          onStickerSelected: n,
          strFlairGroupID: r,
        } = this.props,
        i = [];
      return (
        z(e) &&
          i.push({
            renderTab: (e) =>
              (0, D.jsx)(`span`, {
                title: C(`#AddonPicker_RecentlyUsed`),
                className: v(d, f, e && void 0),
                children: (0, D.jsx)(je, {}),
              }),
            renderContent: () =>
              (0, D.jsx)(V, {
                store: e,
                onEmoticonSelect: (e) => t(e.name),
                onStickerSelect: (e) => n(e.name),
                flairGroupID: r,
              }),
          }),
        (0, D.jsx)(m, {
          children: (0, D.jsx)(O, {
            config: [
              ...i,
              {
                renderTab: (e) =>
                  (0, D.jsx)(`span`, {
                    title: C(`#AddonPicker_Emoticons`),
                    className: v(d, e && void 0),
                    children: (0, D.jsx)(Z, {}),
                  }),
                renderContent: () =>
                  (0, D.jsx)(H, {
                    store: e,
                    onItemSelect: (e) => t(e.name),
                    flairGroupID: r,
                  }),
              },
              {
                renderTab: (e) =>
                  (0, D.jsx)(`span`, {
                    title: C(`#AddonPicker_Stickers`),
                    className: v(d, e && void 0),
                    children: (0, D.jsx)(X, {}),
                  }),
                renderContent: () =>
                  (0, D.jsx)(W, { store: e, onItemSelect: (e) => n(e.name) }),
              },
            ],
          }),
        })
      );
    }
  };
B = y([r], B);
var we = class extends T.Component {
    m_disposeEmoticonStore;
    constructor(e) {
      (super(e), (this.state = { strSearchText: `` }));
      let t = this.props.emoticonStore;
      t.is_initialized ||
        (t.UpdateEmoticonList(),
        (this.m_disposeEmoticonStore = n(
          () => t.is_initialized,
          () => this.forceUpdate(),
        )));
    }
    componentWillUnmount() {
      this.m_disposeEmoticonStore && this.m_disposeEmoticonStore();
    }
    render() {
      return (0, D.jsx)(m, {
        children: (0, D.jsx)(O, {
          config: [
            {
              renderTab: () =>
                (0, D.jsx)(`span`, {
                  title: C(`#AddonPicker_Emoticons`),
                  className: d,
                  children: (0, D.jsx)(Z, {}),
                }),
              renderContent: () =>
                (0, D.jsx)(G, {
                  store: this.props.emoticonStore,
                  onItemSelect: (e) => this.props.OnSelected(e.name, !1),
                  flairGroupID: this.props.strFlairGroupID,
                }),
            },
          ],
        }),
      });
    }
  },
  Te = class extends T.Component {
    m_disposeEmoticonStore;
    constructor(e) {
      (super(e), (this.state = { strSearchText: `` }));
      let t = this.props.emoticonStore;
      t.is_initialized ||
        (t.UpdateEmoticonList(),
        (this.m_disposeEmoticonStore = n(
          () => t.is_initialized,
          () => this.forceUpdate(),
        )));
    }
    componentWillUnmount() {
      this.m_disposeEmoticonStore && this.m_disposeEmoticonStore();
    }
    render() {
      return (0, D.jsx)(m, {
        children: (0, D.jsx)(O, {
          config: [
            {
              renderTab: () =>
                (0, D.jsx)(`span`, {
                  title: C(`#AddonPicker_Emoticons`),
                  className: d,
                  children: (0, D.jsx)(Z, {}),
                }),
              renderContent: () =>
                (0, D.jsx)(K, {
                  store: this.props.emoticonStore,
                  onItemSelect: (e) => this.props.OnSelected(e.name, !1),
                  flairGroupID: this.props.strFlairGroupID,
                }),
            },
          ],
        }),
      });
    }
  },
  V = class extends T.Component {
    state = { filter: `` };
    render() {
      let { store: e, onEmoticonSelect: t, onStickerSelect: n } = this.props,
        { filter: r } = this.state,
        i = [];
      return (
        L(e) &&
          i.push({
            title: C(`#AddonPicker_RecentEmoticons`),
            items: _.FilterEmoticons(L(e), r),
            onItemSelect: t,
            renderItem: (e) => (0, D.jsx)(q, { emoticon: e }),
            keyExtractor: (e) => e.name,
            renderEmpty: () =>
              (0, D.jsx)(F, {
                children: r
                  ? C(`#AddonPicker_NoResults`)
                  : C(`#AddonPicker_NoRecent`, C(`#AddonPicker_Emoticons`)),
              }),
          }),
        R(e).length &&
          i.push({
            title: C(`#AddonPicker_RecentStickers`),
            items: _.FilterStickers(R(e), r),
            onItemSelect: n,
            renderItem: (e) => (0, D.jsx)(J, { sticker: e }),
            keyExtractor: ({ name: e }) => e,
            renderEmpty: () =>
              (0, D.jsx)(F, {
                children: r
                  ? C(`#AddonPicker_NoResults`)
                  : C(`#AddonPicker_NoRecent`, C(`#AddonPicker_Stickers`)),
              }),
          }),
        (0, D.jsx)(M, {
          onFilterChange: (e) => this.setState({ filter: e }),
          filter: r,
          sections: i,
        })
      );
    }
  },
  H = class extends T.Component {
    state = { filter: `` };
    render() {
      let { store: e, onItemSelect: t, flairGroupID: n } = this.props,
        { filter: r } = this.state,
        i = !r && n ? e.GetFlairListByGroupID(n) : e.emoticon_list,
        a = _.FilterEmoticons(i, r).slice(0, I);
      return (0, D.jsx)(j, {
        title: C(`#AddonPicker_Emoticons`),
        items: a,
        onItemSelect: t,
        renderItem: (e) => (0, D.jsx)(q, { emoticon: e }),
        keyExtractor: (e) => e.name,
        onFilterChange: (e) => this.setState({ filter: e }),
        filter: r,
        onSubmit: () => t(a[0]),
        renderEmpty: () =>
          r
            ? (0, D.jsx)(F, { children: C(`#AddonPicker_NoResults`) })
            : (0, D.jsx)(U, {}),
      });
    }
  };
function U() {
  return (0, D.jsxs)(D.Fragment, {
    children: [
      (0, D.jsx)(F, {
        children: C(`#AddonPicker_NoneOwned`, C(`#AddonPicker_Emoticons`)),
      }),
      (0, D.jsx)(F, {
        children: x(
          `#AddonPicker_AcquireAtPointsShopOrMarket`,
          (0, D.jsx)(S, {
            href: `${w.STORE_BASE_URL}points/shop/c/emoticons`,
            children: C(`#AddonPicker_AcquireAtPointsShop_Link`),
          }),
          (0, D.jsx)(S, {
            href: `${w.COMMUNITY_BASE_URL}market`,
            children: C(`#AddonPicker_AcquireAtPointsShopOrMarket_Link`),
          }),
        ),
      }),
    ],
  });
}
var W = class extends T.Component {
    state = { filter: `` };
    render() {
      let { store: e, onItemSelect: t } = this.props,
        { filter: n } = this.state,
        r = _.FilterStickers(e.GetStickerList(), n);
      return (0, D.jsx)(j, {
        title: C(`#EmoticonPicker_StickerHeading`),
        items: r,
        onItemSelect: t,
        renderItem: (e) => (0, D.jsx)(J, { sticker: e }),
        keyExtractor: ({ name: e }) => e,
        onFilterChange: (e) => this.setState({ filter: e }),
        filter: n,
        onSubmit: () => t(r[0]),
        renderEmpty: () =>
          n
            ? (0, D.jsx)(F, { children: C(`#AddonPicker_NoResults`) })
            : (0, D.jsxs)(D.Fragment, {
                children: [
                  (0, D.jsx)(F, {
                    children: C(
                      `#AddonPicker_NoneOwned`,
                      C(`#AddonPicker_Stickers`),
                    ),
                  }),
                  (0, D.jsx)(F, {
                    children: x(
                      `#AddonPicker_AcquireAtPointsShop`,
                      (0, D.jsx)(S, {
                        href: `${w.STORE_BASE_URL}points/shop/c/stickers`,
                        children: C(`#AddonPicker_AcquireAtPointsShop_Link`),
                      }),
                    ),
                  }),
                ],
              }),
      });
    }
  },
  Ee = class extends T.Component {
    state = { filter: `` };
    render() {
      let { store: e, effectSettings: t, onItemSelect: n } = this.props,
        { filter: r } = this.state,
        i = e.GetEffectList().filter(({ name: e }) => e.indexOf(r) > -1);
      return (0, D.jsx)(j, {
        title: C(`#EmoticonPicker_EffectHeading`),
        items: i,
        onItemSelect: n,
        renderItem: (e) => (0, D.jsx)(Oe, { effect: e, roomEffectSettings: t }),
        keyExtractor: ({ name: e }) => e,
        onFilterChange: (e) => this.setState({ filter: e }),
        filter: r,
        onSubmit: () => n(i[0]),
        renderEmpty: () =>
          r
            ? (0, D.jsx)(F, { children: C(`#AddonPicker_NoResults`) })
            : (0, D.jsxs)(D.Fragment, {
                children: [
                  (0, D.jsx)(F, {
                    children: C(
                      `#AddonPicker_NoneOwned`,
                      C(`#AddonPicker_RoomEffects`),
                    ),
                  }),
                  (0, D.jsx)(F, {
                    children: x(
                      `#AddonPicker_AcquireAtPointsShop`,
                      (0, D.jsx)(S, {
                        href: `${w.STORE_BASE_URL}points/shop/c/chateffects`,
                        children: C(`#AddonPicker_AcquireAtPointsShop_Link`),
                      }),
                    ),
                  }),
                ],
              }),
      });
    }
  },
  G = class extends T.Component {
    state = { filter: `` };
    render() {
      let { store: e, onItemSelect: t, flairGroupID: n } = this.props,
        { filter: r } = this.state,
        i = [];
      return (
        L(e).length &&
          i.push({
            title: C(`#AddonPicker_RecentEmoticons`),
            items: _.FilterEmoticons(L(e), r),
            onItemSelect: t,
            renderItem: (e) => (0, D.jsx)(q, { emoticon: e }),
            keyExtractor: (e) => e.name,
            renderEmpty: () =>
              (0, D.jsx)(F, {
                children: r
                  ? C(`#AddonPicker_NoResults`)
                  : C(`#AddonPicker_NoRecent`, C(`#AddonPicker_Emoticons`)),
              }),
          }),
        (0, D.jsx)(M, {
          onFilterChange: (e) => this.setState({ filter: e }),
          filter: r,
          sections: [
            ...i,
            {
              title: C(`#AddonPicker_AllEmoticons`),
              items: _.FilterStickers(e.emoticon_list, r).slice(0, I),
              onItemSelect: t,
              renderItem: (e) => (0, D.jsx)(q, { emoticon: e }),
              keyExtractor: (e) => e.name,
              renderEmpty: () =>
                r
                  ? (0, D.jsx)(F, { children: C(`#AddonPicker_NoResults`) })
                  : (0, D.jsx)(U, {}),
            },
          ],
        })
      );
    }
  };
G = y([r], G);
var K = class extends T.Component {
  state = { filter: `` };
  render() {
    let { store: e, onItemSelect: t, flairGroupID: n } = this.props,
      { filter: r } = this.state;
    return (0, D.jsx)(M, {
      onFilterChange: (e) => this.setState({ filter: e }),
      filter: r,
      sections: [
        {
          title: C(`#ChatEntryButton_Flair`),
          items: _.FilterStickers(e.GetFlairListByGroupID(n), r),
          onItemSelect: t,
          renderItem: (e) => (0, D.jsx)(q, { emoticon: e }),
          keyExtractor: (e) => e.name,
          renderEmpty: () =>
            r
              ? (0, D.jsx)(F, { children: C(`#AddonPicker_NoResults`) })
              : (0, D.jsx)(U, {}),
        },
      ],
    });
  }
};
K = y([r], K);
var q = (e) => {
    let { emoticon: t, large: n } = e,
      r = !t.last_used && t.time_received;
    return (0, D.jsxs)(`div`, {
      className: ne,
      children: [
        (0, D.jsx)(a, { emoticon: t.name, large: n }),
        r && (0, D.jsx)(Y, {}),
      ],
    });
  },
  J = class extends T.Component {
    state = { showHover: !1 };
    m_ref = T.createRef();
    render() {
      let { sticker: e, className: t, ...n } = this.props,
        r = E(w.COMMUNITY_CDN_URL, e.name);
      return (0, D.jsxs)(`div`, {
        ref: this.m_ref,
        className: v(t, te),
        onMouseOver: () => this.setState({ showHover: !0 }),
        onFocus: () => this.setState({ showHover: !0 }),
        onMouseLeave: () => this.setState({ showHover: !1 }),
        onBlur: () => this.setState({ showHover: !1 }),
        ...n,
        children: [
          (0, D.jsx)(`img`, { style: { width: `100%` }, src: r }),
          this.state.showHover &&
            this.m_ref.current &&
            (0, D.jsx)(De, { target: this.m_ref.current, sticker: e }),
        ],
      });
    }
  },
  De = r((e) => {
    let {
        target: t,
        sticker: { name: n, appid: r },
      } = e,
      [i] = p(r, {});
    return (0, D.jsx)(u, {
      target: t,
      title: n,
      subtitle: i?.GetName(),
      children: (0, D.jsx)(`img`, {
        src: E(w.COMMUNITY_CDN_URL, n),
        className: l,
      }),
    });
  }),
  Oe = class extends T.Component {
    state = { showHover: !1 };
    m_ref = T.createRef();
    render() {
      let { effect: e, roomEffectSettings: t, className: n, ...r } = this.props,
        i = t[e.name];
      return (0, D.jsxs)(`div`, {
        ref: this.m_ref,
        onMouseOver: () => this.setState({ showHover: !0 }),
        onFocus: () => this.setState({ showHover: !0 }),
        onMouseLeave: () => this.setState({ showHover: !1 }),
        onBlur: () => this.setState({ showHover: !1 }),
        className: v(n, o),
        ...r,
        children: [
          i.renderEffectIcon(),
          this.state.showHover &&
            this.m_ref.current &&
            (0, D.jsx)(ke, {
              target: this.m_ref.current,
              effect: e,
              roomEffectSettings: t,
            }),
        ],
      });
    }
  },
  ke = r((e) => {
    let {
        target: t,
        effect: { name: n, appid: r },
        roomEffectSettings: i,
      } = e,
      a = i[n],
      [o] = p(r, {});
    return (0, D.jsx)(u, {
      target: t,
      title: n,
      subtitle: o?.GetName(),
      children: (0, D.jsx)(`div`, {
        className: ee,
        children: a.renderEffectIcon(),
      }),
    });
  });
function Y() {
  return (0, D.jsx)(`div`, {
    className: c,
    children: (0, D.jsx)(`div`, { className: s }),
  });
}
function X(e) {
  return (0, D.jsxs)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 36 36`,
    fill: `none`,
    ...e,
    children: [
      (0, D.jsx)(`path`, {
        fill: `currentColor`,
        d: `M8 4C5.79086 4 4 5.79086 4 8V27C4 29.2091 5.79086 31 8 31H13V20C13 16.134 16.134 13 20 13H31V8C31 5.79086 29.2091 4 27 4H8Z`,
      }),
      (0, D.jsx)(`path`, {
        fill: `currentColor`,
        d: `M16 20C16 17.7909 17.7909 16 20 16H31L16 31V20Z`,
      }),
      (0, D.jsx)(`path`, {
        fill: `currentColor`,
        d: `M29 24.0625V25C29 25.2671 28.9738 25.5282 28.9239 25.7806L30.8858 26.1688C30.9609 25.7892 31 25.3982 31 25V24.0625H29Z`,
      }),
      (0, D.jsx)(`path`, {
        fill: `currentColor`,
        d: `M28.3263 27.2225C28.0342 27.6587 27.6587 28.0342 27.2225 28.3263L28.3351 29.9882C28.9885 29.5507 29.5507 28.9885 29.9882 28.3351L28.3263 27.2225Z`,
      }),
      (0, D.jsx)(`path`, {
        fill: `currentColor`,
        d: `M21 29H22.1875V31H19L21 29Z`,
      }),
      (0, D.jsx)(`path`, {
        fill: `currentColor`,
        d: `M24.0625 29H25C25.2671 29 25.5282 28.9738 25.7806 28.9239L26.1688 30.8858C25.7892 30.9609 25.3982 31 25 31H24.0625V29Z`,
      }),
      (0, D.jsx)(`path`, {
        fill: `currentColor`,
        d: `M29 22.1875V21L31 19V22.1875H29Z`,
      }),
    ],
  });
}
function Z(e) {
  return (0, D.jsx)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 36 36`,
    fill: `none`,
    ...e,
    children: (0, D.jsx)(`path`, {
      fill: `currentColor`,
      fillRule: `evenodd`,
      clipRule: `evenodd`,
      d: `M18 3C15.0333 3 12.1332 3.87973 9.66645 5.52796C7.19972 7.17618 5.27713 9.51886 4.14181 12.2597C3.0065 15.0006 2.70945 18.0166 3.28823 20.9264C3.86701 23.8361 5.29562 26.5088 7.3934 28.6066C9.49119 30.7044 12.1639 32.133 15.0737 32.7118C17.9834 33.2906 20.9994 32.9935 23.7403 31.8582C26.4811 30.7229 28.8238 28.8003 30.472 26.3336C32.1203 23.8668 33 20.9667 33 18C33 16.0302 32.612 14.0796 31.8582 12.2597C31.1044 10.4399 29.9995 8.78628 28.6066 7.3934C27.2137 6.00052 25.5601 4.89563 23.7403 4.14181C21.9204 3.38799 19.9698 3 18 3ZM9.00001 15C9.00001 14.4067 9.17595 13.8266 9.5056 13.3333C9.83524 12.8399 10.3038 12.4554 10.852 12.2284C11.4001 12.0013 12.0033 11.9419 12.5853 12.0576C13.1672 12.1734 13.7018 12.4591 14.1213 12.8787C14.5409 13.2982 14.8266 13.8328 14.9424 14.4147C15.0581 14.9967 14.9987 15.5999 14.7716 16.1481C14.5446 16.6962 14.1601 17.1648 13.6667 17.4944C13.1734 17.8241 12.5934 18 12 18C11.2044 18 10.4413 17.6839 9.87869 17.1213C9.31608 16.5587 9.00001 15.7956 9.00001 15ZM24 18C23.4067 18 22.8266 17.8241 22.3333 17.4944C21.8399 17.1648 21.4554 16.6962 21.2284 16.1481C21.0013 15.5999 20.9419 14.9967 21.0576 14.4147C21.1734 13.8328 21.4591 13.2982 21.8787 12.8787C22.2982 12.4591 22.8328 12.1734 23.4147 12.0576C23.9967 11.9419 24.5999 12.0013 25.1481 12.2284C25.6962 12.4554 26.1648 12.8399 26.4944 13.3333C26.8241 13.8266 27 14.4067 27 15C27 15.7956 26.6839 16.5587 26.1213 17.1213C25.5587 17.6839 24.7957 18 24 18ZM26.3149 23.6788C26.7672 22.8295 27 21.9193 27 21H18H9C9 21.9193 9.23279 22.8295 9.68508 23.6788C10.1374 24.5281 10.8003 25.2997 11.636 25.9497C12.4718 26.5998 13.4639 27.1154 14.5558 27.4672C15.6478 27.8189 16.8181 28 18 28C19.1819 28 20.3522 27.8189 21.4442 27.4672C22.5361 27.1154 23.5282 26.5998 24.364 25.9497C25.1997 25.2997 25.8626 24.5281 26.3149 23.6788Z`,
    }),
  });
}
function Ae(e) {
  return (0, D.jsxs)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 36 36`,
    fill: `none`,
    ...e,
    children: [
      (0, D.jsx)(`path`, {
        fill: `currentColor`,
        d: `M14.7163 7.6875L17.2476 15.5344C17.564 16.6102 18.4499 17.4328 19.5257 17.8125L27.3726 20.3438L19.5257 22.875C18.4499 23.1914 17.6273 24.0773 17.2476 25.1531L14.7163 33L12.1851 25.1531C11.8687 24.0773 10.9827 23.2547 9.90696 22.875L2.06009 20.3438L9.90696 17.8125C10.9827 17.4961 11.8054 16.6102 12.1851 15.5344L14.7163 7.6875Z`,
      }),
      (0, D.jsx)(`path`, {
        fill: `currentColor`,
        d: `M24.488 3L25.7861 7.06499C25.9591 7.63321 26.3918 8.07031 26.9543 8.24514L30.9784 9.55643L26.9543 10.8677C26.3918 11.0426 25.9591 11.4796 25.7861 12.0479L24.488 16.1129L23.1899 12.0479C23.0168 11.4796 22.5841 11.0426 22.0216 10.8677L17.9976 9.55643L22.0216 8.24514C22.5841 8.07031 23.0168 7.63321 23.1899 7.06499L24.488 3Z`,
      }),
      (0, D.jsx)(`path`, {
        fill: `currentColor`,
        d: `M8.11778 3.9375L8.76682 5.99185C8.85336 6.25411 9.0697 6.47265 9.32932 6.56007L11.363 7.21571L9.32932 7.87136C9.0697 7.95878 8.85336 8.17732 8.76682 8.43958L8.11778 10.4939L7.46874 8.43958C7.3822 8.17732 7.16586 7.95878 6.90624 7.87136L4.87259 7.21571L6.90624 6.56007C7.16586 6.47265 7.3822 6.25411 7.46874 5.99185L8.11778 3.9375Z`,
      }),
      (0, D.jsx)(`path`, {
        fill: `currentColor`,
        d: `M30.6178 12.375L31.2668 14.4293C31.3534 14.6916 31.5697 14.9102 31.8293 14.9976L33.863 15.6532L31.8293 16.3089C31.5697 16.3963 31.3534 16.6148 31.2668 16.8771L30.6178 18.9314L29.9687 16.8771C29.8822 16.6148 29.6659 16.3963 29.4062 16.3089L27.3726 15.6532L29.4062 14.9976C29.6659 14.9102 29.8822 14.6916 29.9687 14.4293L30.6178 12.375Z`,
      }),
      (0, D.jsx)(`path`, {
        fill: `currentColor`,
        d: `M25.9303 24.5625L26.5793 26.6168C26.6659 26.8791 26.8822 27.0977 27.1418 27.1851L29.1755 27.8407L27.1418 28.4964C26.8822 28.5838 26.6659 28.8023 26.5793 29.0646L25.9303 31.1189L25.2812 29.0646C25.1947 28.8023 24.9784 28.5838 24.7187 28.4964L22.6851 27.8407L24.7187 27.1851C24.9784 27.0977 25.1947 26.8791 25.2812 26.6168L25.9303 24.5625Z`,
      }),
    ],
  });
}
function je(e) {
  let { className: t, ...n } = e;
  return (0, D.jsx)(`svg`, {
    className: v(`SVGIcon_Button SVGIcon_Clock`, t),
    version: `1.1`,
    x: `0px`,
    y: `0px`,
    width: `20px`,
    height: `20px`,
    viewBox: `0 0 24 24`,
    ...n,
    children: (0, D.jsx)(`path`, {
      d: `M15.999 15c-.15 0-.303-.034-.446-.105l-4-2A1.001 1.001 0 0111 12V5a1 1 0 012 0v6.382l3.447 1.724A1 1 0 0115.999 15zM12 24C5.383 24 0 18.617 0 12S5.383 0 12 0s12 5.383 12 12-5.383 12-12 12zm0-22C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2z`,
    }),
  });
}
var Me = `pvP8JT4e7EA-`,
  Ne = `FcUxYTJ41iw-`,
  Pe = `CVH0kQ-5qJ4-`,
  Fe = `-OdMBhmRPrM-`,
  Ie = `ht2q6zu-Yn8-`,
  Le = `kzKCSSWaRZ4-`,
  Re = `_1zsmA-mI3cU-`,
  ze = `_4X5-n9MaD8g-`,
  Q = 1576780700,
  $ = class extends T.Component {
    OnEmoticonClick(e) {
      let {
          emoticonStore: t,
          strFlairGroupID: n,
          SetUIDisplayPref: r,
          contextOptions: i,
          bShowChatAddons: a,
        } = this.props,
        {
          roomEffectSettings: o,
          onRoomEffectSelected: s,
          onStickerSelected: c,
        } = this.props,
        l = null;
      if (
        ((l =
          a && o && s && c
            ? (0, D.jsx)(Ce, {
                emoticonStore: this.props.emoticonStore,
                strFlairGroupID: this.props.strFlairGroupID,
                onEmoticonSelected: (e) => this.props.OnEmoticonSelected(e, !1),
                roomEffectSettings: o,
                onRoomEffectSelected: s,
                onStickerSelected: c,
              })
            : n && t.flair_list && t.GetFlairListByGroupID(n)?.length > 0
              ? (0, D.jsx)(Te, {
                  emoticonStore: this.props.emoticonStore,
                  strFlairGroupID: this.props.strFlairGroupID,
                  OnSelected: this.props.OnEmoticonSelected,
                })
              : (0, D.jsx)(we, {
                  emoticonStore: this.props.emoticonStore,
                  strFlairGroupID: this.props.strFlairGroupID,
                  OnSelected: this.props.OnEmoticonSelected,
                })),
        ie(
          l,
          e,
          i || {
            bOverlapHorizontal: !0,
            bPreferPopLeft: !0,
            bPreferPopTop: !0,
          },
        ),
        this.BHaveUnseenEmoticons() && r)
      ) {
        let e = this.GetNewestIndicatorTime();
        ((!e || e < Q) && (e = Q), r(`rtLastAckedNewEmoticons`, e));
      }
    }
    GetNewestIndicatorTime() {
      let e = this.props.emoticonStore,
        t = -(2 ** 53 - 1),
        n = e.GetTimeReceivedNewestEmoticon();
      n && (t = n);
      let r = e.GetTimeReceivedForStickerOrEffect();
      return ((t = Math.max(r, t)), t > -(2 ** 53 - 1) ? t : void 0);
    }
    BHaveUnseenEmoticons() {
      let { rtLastAckedNewEmoticons: e } = this.props,
        t = this.GetNewestIndicatorTime();
      return !e || e < Q || (t && (!e || e < t));
    }
    render() {
      let { disabled: e, className: t, ttip: n, useImg: r } = this.props,
        i = [t],
        a = !1;
      return (
        e ? i.push(`disabled`) : this.BHaveUnseenEmoticons() && (a = !0),
        n && i.push(`ttip`),
        r
          ? (0, D.jsx)(g, {
              onClick: this.OnEmoticonClick,
              onOKActionDescription: C(`#ChatEntryButton_Emoticon`),
              focusable: !0,
              children: (0, D.jsx)(b, {
                toolTipContent: n,
                children: (0, D.jsx)(`img`, {
                  src: this.props.useImg,
                  className: v(...i),
                  title: this.props.title || C(`#ChatEntryButton_Emoticon`),
                }),
              }),
            })
          : (i.push(Le, Re),
            (0, D.jsx)(se, {
              className: v(...i),
              onOKActionDescription: C(`#ChatEntryButton_Emoticon`),
              type: `button`,
              onClick: this.OnEmoticonClick,
              title: this.props.title || C(`#ChatEntryButton_Emoticon`),
              disabled: e,
              children: (0, D.jsxs)(b, {
                toolTipContent: n,
                children: [
                  this.props.buttonIcon || (0, D.jsx)(re, {}),
                  a && (0, D.jsx)(Y, {}),
                ],
              }),
            }))
      );
    }
  };
(y([oe], $.prototype, `OnEmoticonClick`, null), ($ = y([r], $)));
var Be = $;
export {
  Le as a,
  Ie as c,
  Me as i,
  Y as l,
  Fe as n,
  Ne as o,
  Pe as r,
  ze as s,
  Be as t,
};
