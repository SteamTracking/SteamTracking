/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { At as e, cn as t, vt as n } from "./chunk~de7f2df91c.js";
import { Dt as r, St as i } from "./chunk~25a6634263.js";
import { Kn as a, Ua as o } from "./chunk~1fa4b8f2ff.js";
var s = t(e(), 1),
  c = n(),
  l = class e extends s.Component {
    static GetScrollableClassname() {
      return `vt-scrollable`;
    }
    m_observer = null;
    m_refElement = s.createRef();
    m_elTracked = null;
    m_bPreviouslyIntersecting = !1;
    BTriggerOnce() {
      return (this.props.trigger || `once`) == `once`;
    }
    GetBoundingClientRect() {
      return this.m_refElement.current
        ? this.m_refElement.current.getBoundingClientRect()
        : null;
    }
    DestroyObserver() {
      this.m_observer &&
        (this.m_observer.disconnect(),
        (this.m_observer = null),
        (this.m_elTracked = null));
    }
    componentWillUnmount() {
      this.DestroyObserver();
    }
    componentDidMount() {
      this.UpdateObserver(null);
    }
    componentDidUpdate(e) {
      this.UpdateObserver(e);
    }
    UpdateObserver(e) {
      if (this.m_bPreviouslyIntersecting && this.BTriggerOnce()) return;
      this.m_observer &&
        e &&
        (e.rootMargin != this.m_observer.rootMargin ||
          e.thresholds != this.m_observer.thresholds) &&
        this.DestroyObserver();
      let t = this.m_refElement.current;
      if (
        (this.m_observer &&
          t != this.m_elTracked &&
          (this.m_elTracked && this.m_observer.unobserve(this.m_elTracked),
          (this.m_elTracked = null)),
        !this.m_observer && t)
      ) {
        let e = { root: this.FindScrollableAncestor(t) };
        (this.props.rootMargin && (e.rootMargin = this.props.rootMargin),
          this.props.thresholds && (e.threshold = this.props.thresholds),
          (this.m_observer = a(t, this.OnIntersection, e)));
      }
      this.m_observer &&
        t &&
        t != this.m_elTracked &&
        (this.m_observer.observe(t), (this.m_elTracked = t));
    }
    FindScrollableAncestor(t) {
      return i(t, (t) => {
        let n = this.props.horizontal
          ? window.getComputedStyle(t).overflowX
          : window.getComputedStyle(t).overflowY;
        return !!(
          n == `scroll` ||
          n == `auto` ||
          t.classList.contains(e.GetScrollableClassname())
        );
      });
    }
    HandleRef = (e) => {
      (r(this.m_refElement, e),
        this.props.containerRef && r(this.props.containerRef, e));
    };
    OnIntersection = (e) => {
      let t = !1;
      for (let n of e)
        if (n.isIntersecting) {
          t = !0;
          break;
        }
      this.m_bPreviouslyIntersecting != t &&
        ((this.m_bPreviouslyIntersecting = t),
        this.props.onVisibilityChange && this.props.onVisibilityChange(t),
        t && this.BTriggerOnce() && this.DestroyObserver());
    };
    render() {
      let {
        onVisibilityChange: e,
        rootMargin: t,
        trigger: n,
        horizontal: r,
        containerRef: i,
        ...a
      } = this.props;
      return (0, c.jsx)(o, {
        ref: this.HandleRef,
        ...a,
        children: this.props.children,
      });
    }
  },
  u = s.createContext({ enabled: !0 });
function d(e) {
  let {
      placeholderWidth: t,
      placeholderHeight: n,
      holdGamepadFocus: r = !1,
      releaseGamepadFocusWhenEmpty: i = !1,
      onRender: a,
      style: d,
      mode: p = `JustLoad`,
      children: m,
      ...h
    } = e,
    g = s.useContext(u),
    [_, v] = s.useState(() => ({
      bRenderChildren: !g.enabled,
      nPrevRenderHeight: 0,
      nPrevRenderWidth: 0,
    })),
    y = s.useRef(null),
    b = p === `LoadAndUnload` && g.enabled,
    x = s.useCallback(
      (e) => {
        v((t) => {
          if (t.bRenderChildren === e || (t.bRenderChildren && !b)) return t;
          let n = 0,
            r = 0;
          if (y.current) {
            let e = y.current.getBoundingClientRect();
            e && ((n = e.width), (r = e.height));
          }
          return (
            e && a && a(),
            { bRenderChildren: e, nPrevRenderWidth: n, nPrevRenderHeight: r }
          );
        });
      },
      [b, a],
    );
  s.useEffect(() => {
    g.enabled || x(!0);
  }, [g.enabled, x]);
  let S = d;
  if (!_.bRenderChildren) {
    let e = _.nPrevRenderWidth || t,
      r = _.nPrevRenderHeight || n;
    (r !== void 0 || e !== void 0) && (S = { ...d, minHeight: r, minWidth: e });
  }
  let C = b ? `repeated` : `once`,
    w = (0, c.jsx)(l, {
      containerRef: y,
      style: S,
      ...h,
      onVisibilityChange: x,
      trigger: C,
      children: _.bRenderChildren && m,
    });
  return (
    r &&
      (w = (0, c.jsx)(o, {
        focusableIfEmpty: !0,
        style: { height: `100%` },
        fnCanTakeFocus: i && _.bRenderChildren ? f : void 0,
        children: w,
      })),
    w
  );
}
function f(e) {
  return e.m_rgChildren.some((e) => {
    let t = e.GetFocusable();
    return t === `self` || (t === `children` && f(e));
  });
}
export { l as n, d as t };
