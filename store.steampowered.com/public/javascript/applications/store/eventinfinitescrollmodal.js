/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, c as n, dt as r, et as i } from "./chunk~01cfc309bf.js";
import { i as a } from "./chunk~cf3721cc1c.js";
import "./chunk~8681f5c764.js";
import { t as o } from "./chunk~eefd71512b.js";
import {
  L as s,
  Mn as c,
  Sx as l,
  Wr as u,
  Zu as d,
  fx as f,
  i as p,
  md as m,
  or as h,
  t as g,
  wl as _,
  yx as v,
} from "./main.js";
var y = e(i()),
  b = e(t()),
  x = r(),
  S = (e) => {
    let { bShowOnlyInitialEvent: t } = e,
      n = v(),
      r = s();
    return (0, x.jsx)(_, {
      children: (0, x.jsx)(C, {
        ...e,
        bShowOnlyInitialEvent: t || n,
        tracker: r,
      }),
    });
  },
  C = class extends b.Component {
    state = { bLoading: !1, eventModel: this.props.eventModel };
    m_refParent = b.createRef();
    m_cancelSignal = y.default.CancelToken.source();
    componentDidMount() {
      this.state.eventModel || this.setState({ bLoading: !0 }, this.LoadEvent);
      let e = this.GetBodyElement();
      e && this.props.bPrimaryPageFeature && e.classList.add(h);
    }
    componentWillUnmount() {
      this.m_cancelSignal.cancel(`EventInfiniteScrollModal unmounting`);
      let e = this.GetBodyElement();
      e && this.props.bPrimaryPageFeature && e.classList.remove(h);
    }
    GetBodyElement() {
      return this.m_refParent.current
        ? this.m_refParent.current.closest(`body`)
        : null;
    }
    async LoadEvent() {
      let {
        appid: e,
        clanSteamID: t,
        announcementGID: n,
        partnerEventStore: r,
        additionalParams: i,
      } = this.props;
      r.LoadAdjacentPartnerEventsByAnnouncement(
        n,
        t,
        e,
        0,
        3,
        i,
        this.m_cancelSignal,
      )
        .then((e) => {
          e.length > 0
            ? this.setState(
                { bLoading: !1, eventModel: e[0] },
                this.HandleReadEvent,
              )
            : (this.props.onEventNotFound && this.props.onEventNotFound(),
              this.setState({ bLoading: !1 }));
        })
        .catch((e) => {
          let t = m(e);
          (console.error(`EventInfiniteScrollModal failed ` + t.strErrorMsg, t),
            this.setState({ bLoading: !1 }));
        });
    }
    async HandleReadEvent() {
      let { eventModel: e } = this.state,
        { trackingLocation: t, tracker: n } = this.props;
      e && e.BIsPartnerEvent() && (n.RecordEventRead(e, t ?? 0), n.Flush());
    }
    render() {
      let { bShowOnlyInitialEvent: e } = this.props,
        { bLoading: t, eventModel: n } = this.state;
      if (t)
        return (0, x.jsx)(c, {
          active: !0,
          children: (0, x.jsx)(`div`, {
            className: g,
            style: { height: `400px` },
            children: (0, x.jsx)(o, {}),
          }),
        });
      let {
          closeModal: r,
          appid: i,
          clanSteamID: s,
          className: f,
          partnerEventStore: m,
          showAppHeader: h,
          bPrimaryPageFeature: _,
          additionalParams: v,
          eventClassName: y,
        } = this.props,
        b;
      l.IN_CLIENT &&
        n?.appid &&
        (d.Get().HintLoad(),
        d.Get().BOwnsApp(n.appid) &&
          (b = (e) => u(e, `steam://nav/games/details/` + n.appid)));
      let S = (0, x.jsx)(p, {
        children: (t) =>
          (0, x.jsx)(a, {
            initialEvent: n,
            appid: i,
            clanSteamID: s,
            partnerEventStore: m,
            emoticonStore: t,
            closeModal: _ ? void 0 : r,
            showAppHeader: h,
            bShowOnlyInitialEvent: e,
            additionalParams: v,
            eventClassName: y,
            onAppIconClick: b,
          }),
      });
      return _
        ? S
        : (0, x.jsx)(c, {
            active: !0,
            children: (0, x.jsx)(`div`, { className: f, children: S }),
          });
    }
  };
C = f([n], C);
export { S as t };
