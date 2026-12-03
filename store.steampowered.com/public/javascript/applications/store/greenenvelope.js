/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n, l as r } from "./chunk~01cfc309bf.js";
import { n as i, t as a } from "./chunk~a0dd05a569.js";
import { n as o } from "./chunk~d382bdf2cf.js";
import {
  $v as s,
  AS as c,
  Bc as l,
  Cb as u,
  Cx as d,
  Cy as f,
  Dy as p,
  Ei as m,
  Ey as h,
  F as g,
  Gc as _,
  Go as v,
  Jo as y,
  Jv as b,
  Ka as x,
  Kv as S,
  M as C,
  N as w,
  NS as ee,
  Ob as T,
  Pb as E,
  Qy as D,
  Rc as O,
  Rr as te,
  Ti as ne,
  Uv as re,
  Wo as ie,
  Za as ae,
  _o as oe,
  _t as se,
  cc as ce,
  cd as le,
  db as k,
  dl as ue,
  es as de,
  fb as A,
  gc as j,
  jS as fe,
  rc as M,
  sb as N,
  sc as pe,
  vc as me,
  xo as he,
  xx as P,
  yt as ge,
} from "./main.js";
import { n as _e } from "./chunk~437071091c.js";
import {
  _ as ve,
  a as ye,
  c as be,
  d as xe,
  f as Se,
  g as Ce,
  h as we,
  i as Te,
  l as Ee,
  m as De,
  n as Oe,
  o as ke,
  p as Ae,
  r as je,
  s as Me,
  t as Ne,
  u as F,
  v as Pe,
  y as Fe,
} from "./chunk~f169880238.js";
var I = e(t()),
  Ie = `wiJqXTPU468-`,
  Le = `hioRg1nXJCQ-`,
  Re = `_0aFiUekNE6I-`,
  ze = `_6CRZVgXX8WU-`,
  Be = `-RS5MjpS9jg-`,
  Ve = `VCr0rtJhkqE-`,
  He = `_251Yq-pwxUA-`,
  Ue = `L0aJl-TTCO0-`,
  We = `jw00MnpI46s-`,
  Ge = `yV0P89CB4mg-`,
  Ke = `d2UeLuiq6xY-`,
  qe = `EJrQKVkzhjk-`,
  Je = `M7XVUF5aHZw-`,
  Ye = `GDByqt7FPpw-`,
  Xe = `wDxGI9lKYwM-`,
  Ze = `bhbnhf7x6FA-`;
function Qe(e) {
  if (!e) return;
  let t = typeof e == `string` ? e : e.locString,
    n = typeof e == `string` ? [] : e.params || [];
  if (t) return t[0] === `#` ? N(t, ...n) : t;
}
function $e(e, t) {
  return I.useMemo(() => {
    if (e === void 0) return null;
    let n = De(e),
      r = ve(t);
    if (!n || !r) return null;
    let i =
        typeof n.displayNameLoc == `function`
          ? n.displayNameLoc(r)
          : { locString: n.displayNameLoc },
      a =
        typeof n.titleLoc == `function`
          ? n.titleLoc(r)
          : { locString: n.titleLoc },
      o =
        typeof n.bodyLoc == `function`
          ? n.bodyLoc(r)
          : { locString: n.bodyLoc },
      s = typeof n.image == `function` ? n.image(r) : n.image,
      c = typeof n.link == `function` ? n.link(r) : n.link;
    return {
      display_name: Qe(i),
      title: Qe(a),
      body: Qe(o),
      image: s,
      link: c,
    };
  }, [t, e]);
}
function et(e, t) {
  return I.useMemo(() => {
    let n = Ce(e),
      r = ve(t);
    if (!n) return null;
    let i = typeof n.titleLoc == `string` ? n.titleLoc : n.titleLoc(r),
      a = typeof n.bodyLoc == `string` ? n.bodyLoc : n.bodyLoc(r),
      o = typeof n.url == `string` ? n.url : n.url(r),
      s =
        typeof n.steamidAttribute == `string`
          ? n.steamidAttribute
          : n.steamidAttribute(r);
    return { strTitleLoc: i, strBodyLoc: a, strUrl: o, steamid: r && r[s] };
  }, [t, e]);
}
function L(e) {
  return I.useMemo(() => (Me(e.type) ? we(e) : null), [e]);
}
var tt = `xKH6brPrFV4-`,
  nt = `TGHZjszXouA-`,
  rt = `_6e5Lw2oBEA8-`,
  it = `WRvk-2z-S7U-`,
  at = `nvOZwARKtWQ-`,
  ot = `XA47jRZ-kl4-`,
  R = `_5TOP1rhjK9g-`,
  st = `cfYT-RvHPnk-`,
  ct = `X7vR4UwyQ10-`,
  lt = `YhW9H-T-Hto-`,
  ut = `uxNRiRH0W-8-`,
  dt = `ts49d7c2wyQ-`,
  ft = `_4wHdhfSncuQ-`,
  pt = `_3GiOMfMgSIk-`,
  mt = `rnSSdvjnnIY-`,
  ht = `PqHuV1F7Sv8-`,
  gt = `YR06jcjcqq0-`,
  _t = `N-3dV6EGIb0-`,
  vt = `_8dzP2cjjs8I-`,
  yt = `_78CF9aUvUeY-`,
  bt = `iq-v-asRRbU-`,
  xt = `BIeyjH0P840-`,
  St = `rreXhb5OR24-`,
  Ct = `ohF5M-dbfvU-`,
  wt = `FSYcqMA13Ys-`,
  Tt = `oFu8pAhMtAE-`,
  Et = `dNwwI424aTg-`,
  z = n();
function Dt(e) {
  let { onActivate: t, icon: n, body: r, eUIMode: i, classNames: a } = e,
    o = t,
    s = at;
  return (
    i == 7 ? (s = _t) : i == 3 && (s = gt),
    (s = O(s, a)),
    (0, z.jsx)(_, {
      className: s,
      onActivate: o,
      children: (0, z.jsx)(`div`, {
        className: R,
        children: (0, z.jsxs)(`div`, {
          className: ft,
          children: [(0, z.jsx)(`span`, { className: ct, children: n }), r],
        }),
      }),
    })
  );
}
function Ot(e) {
  let {
    count: t,
    icon: n,
    onActivate: r,
    strBody: i,
    bAlwaysShow: a,
    eUIMode: o,
    classNames: s,
    visible: c,
  } = e;
  return !t && !a
    ? null
    : (0, z.jsx)(Dt, {
        icon: n,
        body: i,
        onActivate: r,
        eUIMode: o,
        classNames: s,
        visible: c,
      });
}
function B(e) {
  let {
      nUnread: t,
      location: n,
      eUIMode: r,
      bLoading: i,
      footer: a,
      bNewIndicator: o,
    } = e,
    [s, c] = I.useState(+!!i),
    [l, u] = I.useState(void 0);
  (I.useEffect(() => {
    s == 1 && !i ? c(2) : s == 2 && i && c(1);
  }, [s, i]),
    I.useEffect(() => {
      let e = window.setTimeout(() => c(0), 2e4);
      return () => window.clearTimeout(e);
    }, []),
    I.useEffect(() => {
      t && t > 0 && l !== `_78CF9aUvUeY-` && n != 2 && n != 1
        ? u(yt)
        : !t && l == `_78CF9aUvUeY-` && u(vt);
    }, [t, n, l]));
  let d = e.onActivate;
  ((d ||= () => console.log(`Missing activate function`)),
    s == 1 && (d = void 0));
  let f = it;
  n == 4 ? (f = pt) : n == 2 ? (f = ht) : (r == 7 || r == 3) && (f = mt);
  let p = null;
  if (s != 0 && n != 2 && n != 1) {
    let e = s == 2 ? St : null;
    p = (0, z.jsxs)(`div`, {
      className: O(xt, e),
      children: [
        (0, z.jsx)(`div`, { className: O(ot, Ct) }),
        (0, z.jsxs)(`div`, {
          className: R,
          children: [
            (0, z.jsx)(`div`, { className: O(st, Tt) }),
            (0, z.jsx)(`div`, { className: O(bt, wt) }),
          ],
        }),
      ],
    });
  }
  return (0, z.jsxs)(_, {
    onActivate: d,
    className: nt,
    onOptionsButton: e.onOptionsButton,
    onOptionsActionDescription: e.onOptionsButtonDesc,
    children: [
      (0, z.jsxs)(`div`, {
        className: O(f, l),
        children: [
          (0, z.jsx)(`div`, { className: ot, children: e.logo }),
          e.personaStatus &&
            (0, z.jsx)(`div`, {
              className: O(`ZQ9KB1rwRQg-`, e.personaStatus),
            }),
          (0, z.jsx)(`div`, { className: R, children: e.children }),
          p,
          o && (0, z.jsx)(kt, { location: n }),
        ],
      }),
      a || null,
    ],
  });
}
function kt(e) {
  let { location: t } = e;
  return t == 3
    ? (0, z.jsx)(`div`, { className: Et, children: (0, z.jsx)(oe, {}) })
    : null;
}
function V(e) {
  let {
      icon: t,
      title: n,
      timestamp: r,
      location: i,
      fnRenderTimestamp: a,
    } = e,
    o = !!r && (i == 3 || i == 4),
    s;
  return (
    (s = i == 4 ? Mt : (a ?? Nt)),
    (0, z.jsxs)(`div`, {
      className: st,
      children: [
        (0, z.jsx)(At, { icon: t }),
        !!n && (0, z.jsx)(jt, { title: n }),
        o && s({ timestamp: r }),
      ],
    })
  );
}
function At(e) {
  return (0, z.jsxs)(z.Fragment, {
    children: [
      !!e.icon &&
        (0, z.jsx)(`div`, { className: `X7vR4UwyQ10-`, children: e.icon }),
      ` `,
    ],
  });
}
function jt(e) {
  return (0, z.jsx)(`div`, { className: lt, children: e.title });
}
function H(e) {
  let t = O(ut, e.multiline && `ho1ru92H8AU-`);
  return (0, z.jsx)(`div`, { className: t, children: e.children });
}
function U(e) {
  let t = O(dt, e.multiline && `ho1ru92H8AU-`);
  return (0, z.jsx)(`div`, { className: t, children: e.children });
}
function Mt(e) {
  if (e.timestamp === void 0) return null;
  let t = new Date(),
    n = new Date(e.timestamp * 1e3),
    r = u(e.timestamp);
  return (
    E(t, n) || (r = T(e.timestamp, !1, !1, !1) + ` ` + r),
    (0, z.jsx)(`div`, { className: rt, children: r })
  );
}
function Nt(e) {
  if (e.timestamp === void 0) return null;
  let t = new Date(),
    n = new Date(e.timestamp * 1e3),
    r = E(t, n) ? u(e.timestamp) : T(e.timestamp, !1, !1, !1);
  return (0, z.jsx)(`div`, { className: rt, children: r });
}
function W(e) {
  return e == 1;
}
function Pt(e, t) {
  return I.useCallback(
    (n) => {
      (e && e(n), t && t());
    },
    [e, t],
  );
}
var Ft = `vjeKRorxqWY-`,
  It = `UWjdKshdhD8-`,
  Lt = `RZ1644uUH-k-`,
  Rt = `_5LTIC-a3DVw-`,
  zt = `BXKoUPp7c7k-`,
  Bt = `kg8VJS07NZk-`,
  Vt = `_8zZun04K77E-`,
  Ht = `rK6Z0uFfmRo-`;
function G(e) {
  let {
      onActivate: t,
      onDismiss: n,
      logo: r,
      icon: i,
      title: a,
      body: o,
      personaStatus: s,
      className: c,
      singleLineOnly: l,
      fullWidth: u,
      bodySuffix: d,
      bodySuffixToken: f,
    } = e,
    p = Pt(t, n);
  return (
    d &&
      f &&
      (o = A(
        f,
        (0, z.jsx)(`span`, { className: Vt, children: o }),
        (0, z.jsx)(`span`, { className: Ht, children: d }),
      )),
    (0, z.jsxs)(_, {
      className: O(Bt, !l && !d && `_5OrWG-2Mx14-`, c),
      onActivate: p,
      onMouseDown: (e) => {
        e.button == 1 && n && n();
      },
      children: [
        (0, z.jsx)(`div`, { className: zt, children: r }),
        e.personaStatus &&
          (0, z.jsx)(`div`, { className: O(`f0Hsd0awDV4-`, s) }),
        (0, z.jsxs)(`div`, {
          className: O(Ft, u && `Dcsg7SLpVF8-`),
          children: [
            (0, z.jsxs)(`div`, {
              className: It,
              children: [
                !!i &&
                  (0, z.jsx)(`div`, { className: `q9vQBNOskjU-`, children: i }),
                (0, z.jsx)(`div`, { className: Lt, children: a }),
              ],
            }),
            (0, z.jsx)(`div`, {
              className: O(Rt, !!d && `Mx1dwYBxHfo-`),
              children: o,
            }),
          ],
        }),
      ],
    })
  );
}
var K = `wtEvuR05t3A-`,
  Ut = `JxEGxPRLYiU-`,
  q = `QEIVNNUa9hM-`,
  Wt = `GYEm-fQU5e0-`,
  Gt = `jkcoKzEvvVE-`,
  Kt = `Z-UOt0JU-rA-`;
function qt(e) {
  switch (e) {
    case 6:
      return (0, z.jsx)(ce, {});
    case 11:
      return (0, z.jsx)(pe, {});
    default:
      return (0, z.jsx)(M, {});
  }
}
function Jt(e) {
  let {
      fallbackLogo: t,
      data: n,
      location: r,
      icon: i,
      timestamp: a,
      fnRenderTimestamp: o,
      onHide: s,
    } = e,
    c = typeof n?.image == `number`,
    l = c ? { appid: n.image } : void 0,
    { data: u } = b(l),
    { data: d } = re(l),
    f = n?.display_name ?? ``,
    p = n?.title ?? n?.body,
    m = n?.title ? n.body : null,
    h = W(r),
    g = l && (!u || !d),
    [_, v] = I.useState(!1),
    y = () => v(!0),
    x = null;
  if (c) x = an(d, t, h);
  else {
    let e = h ? q : K;
    x =
      n?.image && !_
        ? (0, z.jsx)(`img`, { className: e, src: n.image, onError: y })
        : t;
  }
  return h
    ? (0, z.jsx)(G, { ...e, logo: x, icon: i, title: f, body: p })
    : (0, z.jsx)(Y, {
        children: (0, z.jsxs)(B, {
          logo: x,
          bLoading: g,
          ...e,
          children: [
            (0, z.jsx)(V, {
              icon: i,
              title: f,
              timestamp: a,
              location: r,
              fnRenderTimestamp: o,
            }),
            (0, z.jsx)(H, { multiline: !m, children: p }),
            !!m && (0, z.jsx)(U, { children: m }),
            s ? (0, z.jsx)(J, { onHide: s }) : null,
          ],
        }),
      });
}
function Yt(e) {
  let {
      displayName: t,
      location: n,
      icon: r,
      timestamp: i,
      fnRenderTimestamp: a,
      onHide: o,
    } = e,
    s = W(n),
    c = N(`#SteamNotifications_TradeOffer_Title`),
    l = s
      ? N(`#SteamNotifications_TradeOffer_Body_Short`, t ?? ``)
      : N(`#SteamNotifications_TradeOffer_Body`),
    u = N(`#SteamNotifications_TradeOffer_Description`, t ?? ``),
    d = !t;
  return s
    ? (0, z.jsx)(G, { ...e, logo: e.logo, icon: e.icon, title: c, body: l })
    : (0, z.jsx)(Y, {
        children: (0, z.jsxs)(B, {
          bLoading: d,
          ...e,
          children: [
            (0, z.jsx)(V, {
              icon: r,
              title: c,
              timestamp: i,
              location: n,
              fnRenderTimestamp: a,
            }),
            (0, z.jsx)(H, { children: l }),
            (0, z.jsx)(U, { children: u }),
            o ? (0, z.jsx)(J, { onHide: o }) : null,
          ],
        }),
      });
}
var Xt = (e) => {
  let {
      location: t,
      icon: n,
      timestamp: r,
      fnRenderTimestamp: i,
      onHide: a,
    } = e,
    o = W(t),
    s = N(`#SteamNotifications_TradeReversal_Title`),
    c = N(
      o
        ? `#SteamNotifications_TradeReversal_Body_Short`
        : `#SteamNotifications_TradeReversal_Body`,
    ),
    l = N(`#SteamNotifications_TradeReversal_Description`);
  return o
    ? (0, z.jsx)(G, { ...e, logo: e.logo, icon: e.icon, title: s, body: c })
    : (0, z.jsx)(Y, {
        children: (0, z.jsxs)(B, {
          ...e,
          children: [
            (0, z.jsx)(V, {
              icon: n,
              title: s,
              timestamp: r,
              location: t,
              fnRenderTimestamp: i,
            }),
            (0, z.jsx)(H, { children: c }),
            (0, z.jsx)(U, { children: l }),
            a ? (0, z.jsx)(J, { onHide: a }) : null,
          ],
        }),
      });
};
function Zt(e) {
  let {
      senderName: t,
      location: n,
      icon: r,
      timestamp: i,
      fnRenderTimestamp: a,
      onHide: o,
    } = e,
    s = W(n),
    c = s
      ? N(`#Notification_GiftReceived_Body_Short`, t ?? ``)
      : N(`#Notification_GiftReceived_Body`),
    l = t ? N(`#Notification_GiftReceived_Description`, t) : null,
    u = N(`#Notification_GiftReceived_Title`),
    d = !t;
  return s
    ? (0, z.jsx)(G, { ...e, logo: e.logo, icon: e.icon, title: u, body: c })
    : (0, z.jsx)(Y, {
        children: (0, z.jsxs)(B, {
          bLoading: d,
          ...e,
          children: [
            (0, z.jsx)(V, {
              icon: r,
              title: u,
              timestamp: i,
              location: n,
              fnRenderTimestamp: a,
            }),
            (0, z.jsx)(H, { multiline: !l, children: c }),
            !!l && (0, z.jsx)(U, { children: l }),
            o ? (0, z.jsx)(J, { onHide: o }) : null,
          ],
        }),
      });
}
function Qt(e) {
  let {
      requestorName: t,
      requestorAvatarURL: n,
      fallbackLogo: r,
      data: i,
      location: a,
      icon: o,
      timestamp: s,
      fnRenderTimestamp: c,
      onHide: l,
    } = e,
    u = W(a),
    d = ``;
  t && i.state == 2
    ? (d = N(`#SteamNotifications_FriendInvite_Description_AwaitingResponse`))
    : t && i.state == 3
      ? (d = N(`#SteamNotifications_FriendInvite_Description_Friends`))
      : t && (d = N(`#SteamNotifications_FriendInvite_Description`));
  let [f, p] = I.useState(!1),
    m = () => p(!0),
    h = r;
  if (n && !f) {
    let e = i.state == 3 && a != 1,
      t = u ? q : K;
    h = (0, z.jsxs)(_, {
      style: { position: `relative` },
      children: [
        e && (0, z.jsx)(ie, { className: `A9KSdbG38mc-` }),
        (0, z.jsx)(`img`, { className: t, src: n, onError: m }),
      ],
    });
  }
  let g = t || N(`#SteamNotifications_FriendInvite_Body_Generic`),
    v = !t;
  return u
    ? (0, z.jsx)(G, {
        ...e,
        logo: h,
        icon: e.icon,
        title: N(`#Notification_FriendInvite_Title`),
        body: g,
      })
    : (0, z.jsx)(Y, {
        children: (0, z.jsxs)(B, {
          logo: h,
          bLoading: v,
          ...e,
          children: [
            (0, z.jsx)(V, {
              icon: o,
              title: N(`#Notification_FriendInvite_Title`),
              timestamp: s,
              location: a,
              fnRenderTimestamp: c,
            }),
            (0, z.jsx)(H, { multiline: !d, children: g }),
            !!d && (0, z.jsx)(U, { children: d }),
            l ? (0, z.jsx)(J, { onHide: l }) : null,
          ],
        }),
      });
}
function $t(e) {
  let {
      itemState: t,
      fallbackLogo: n,
      data: r,
      location: i,
      icon: a,
      timestamp: o,
      appName: s,
      fnRenderTimestamp: c,
      nUnread: l,
      onHide: u,
    } = e,
    [d, f] = I.useState(!1),
    p = () => f(!0),
    m = W(i),
    h = n;
  if (t?.icon_url && !d) {
    let e = `${P.COMMUNITY_CDN_URL}economy/image/${t.icon_url}`,
      n = t.background_color ? `#` + t.background_color : null,
      r = m ? q : K;
    h = (0, z.jsx)(_, {
      style: { position: `relative` },
      children: (0, z.jsx)(`img`, {
        className: r,
        style: { backgroundColor: n ?? void 0, justifyContent: `center` },
        src: e,
        onError: p,
      }),
    });
  }
  let g = r.appid == 753,
    v = null;
  if (l !== void 0 && l > 1) {
    let e = l - 1;
    v = g
      ? N(`#Notification_Item_RollupMore_Steam`, e)
      : s
        ? N(`#Notification_Item_RollupMore_GameName`, e, s)
        : N(`#Notification_Item_RollupMore`, e);
  } else s && (v = g ? s : N(`#Notification_Item_Single_GameName`, s));
  let y = t?.name ? t.name : N(`#Notification_Item_Body_Generic`),
    b = !t;
  if (m) {
    let t = ``;
    return (
      (t = s
        ? N(
            l > 1
              ? `#Notification_Item_Body_Short_Plural`
              : `#Notification_Item_Body_Short`,
            s,
          )
        : N(`#Notification_Item_Body_Generic`)),
      (0, z.jsx)(G, {
        ...e,
        logo: h,
        icon: e.icon,
        title: N(`#Notification_ItemAnnouncement_Body`),
        body: t,
      })
    );
  }
  return (0, z.jsx)(Y, {
    children: (0, z.jsxs)(B, {
      logo: h,
      bLoading: b,
      ...e,
      children: [
        (0, z.jsx)(V, {
          icon: a,
          title: N(`#Notification_ItemAnnouncement_TitleLong`),
          timestamp: o,
          location: i,
          fnRenderTimestamp: c,
        }),
        (0, z.jsx)(H, { multiline: !v, children: y }),
        !!v && (0, z.jsx)(U, { children: v }),
        u ? (0, z.jsx)(J, { onHide: u }) : null,
      ],
    }),
  });
}
function en(e) {
  let {
      fallbackLogo: t,
      data: n,
      location: r,
      icon: i,
      timestamp: a,
      fnRenderTimestamp: o,
      onHide: s,
    } = e,
    c = W(r),
    l = n.appid ? { appid: n.appid } : void 0,
    { data: u } = b(l),
    { data: d } = re(l),
    f = an(d, t, c),
    p = l && (!u || !d),
    m = ``;
  return (
    n.state == 1
      ? (m =
          c && u?.name
            ? N(`#SteamNotification_AsyncGame_Action_Short`, u.name)
            : N(`#SteamNotification_AsyncGame_Action`))
      : n.state == 2 &&
        (m =
          c && u?.name
            ? N(`#SteamNotification_AsyncGame_Done_Short`, u.name)
            : N(`#SteamNotification_AsyncGame_Done`)),
    c
      ? (0, z.jsx)(G, {
          ...e,
          logo: f,
          icon: e.icon,
          title: N(`#SteamNotification_AsyncGame_Title`),
          body: m,
        })
      : (0, z.jsx)(Y, {
          children: (0, z.jsxs)(B, {
            logo: f,
            bLoading: p,
            ...e,
            children: [
              (0, z.jsx)(V, {
                icon: i,
                title: N(`#SteamNotification_AsyncGame_Title`),
                timestamp: a,
                location: r,
                fnRenderTimestamp: o,
              }),
              (0, z.jsx)(H, { children: m }),
              (0, z.jsx)(U, { children: u?.name }),
              s ? (0, z.jsx)(J, { onHide: s }) : null,
            ],
          }),
        })
  );
}
function tn(e) {
  let {
      title: t,
      body: n,
      logoUrl: r,
      bDataLoading: i,
      icon: a,
      onHide: o,
      location: s,
      timestamp: c,
      fnRenderTimestamp: l,
      onActivate: u,
      personaStatus: d,
    } = e,
    f = W(s),
    p = f ? q : K,
    m = (0, z.jsx)(_, {
      style: { position: `relative` },
      children: (0, z.jsx)(`img`, {
        className: p,
        style: { justifyContent: `center` },
        src: r,
      }),
    });
  return f
    ? (0, z.jsx)(G, {
        logo: m,
        icon: e.icon,
        title: t,
        body: n,
        onActivate: u,
        personaStatus: d,
      })
    : (0, z.jsx)(Y, {
        children: (0, z.jsxs)(B, {
          logo: m,
          bLoading: i,
          onActivate: u,
          personaStatus: d,
          ...e,
          children: [
            (0, z.jsx)(V, {
              icon: a,
              title: t,
              timestamp: c,
              location: s,
              fnRenderTimestamp: l,
            }),
            (0, z.jsx)(H, { multiline: !0, children: n }),
            o ? (0, z.jsx)(J, { onHide: o }) : null,
          ],
        }),
      });
}
function nn(e) {
  let {
      currentUserSteamID: t,
      fallbackLogo: n,
      postedByDisplayName: r,
      postedByAvatarURL: i,
      ownerDisplayName: a,
      data: o,
      location: s,
      icon: c,
      timestamp: l,
      fnRenderTimestamp: u,
      nUnread: d,
      appName: f,
      onHide: p,
      commentTitle: m,
      commentBody: h,
    } = e,
    g = m,
    _ = W(s),
    [v, y] = I.useState(!1),
    b = () => y(!0),
    [x, S] = _e(o.bclan_account ? o.owner_steam_id?.GetAccountID() : void 0),
    C = ye(o) ? r : null,
    w = je(o) ? a : null;
  o.comment_type == 10
    ? (g =
        o.owner_steam_id?.ConvertTo64BitString() == t
          ? s == 4 && C
            ? N(`#SteamNotifications_Comment_Your_Profile_By`, C)
            : N(`#SteamNotifications_Comment_Your_Profile`)
          : w
            ? s == 4 && C
              ? N(`#SteamNotifications_Comment_Player_Profile_By`, C, w)
              : N(`#SteamNotifications_Comment_Player_Profile`, w)
            : N(`#SteamNotifications_Comment_Profile`))
    : o.comment_type == 5 && o.json_data?.file_type == 5
      ? (g =
          o.owner_steam_id?.ConvertTo64BitString() == t
            ? f
              ? N(`#SteamNotifications_Comment_Your_Screenshot_Game`, f)
              : N(`#SteamNotifications_Comment_Your_Screenshot`)
            : f
              ? N(`#SteamNotifications_Comment_Screenshot_Game`, f)
              : N(`#SteamNotifications_Comment_Screenshot`))
      : !g && o.json_data?.title && (g = o.json_data.title);
  let ee = null;
  o.brate_limited
    ? (g =
        o.comment_type == 7 && o.bis_forum && h
          ? N(`#SteamNotifications_Comment_RateLimited_Forum`, h)
          : N(`#SteamNotifications_Comment_RateLimited`))
    : (ee =
        o.comment_type == 7 && o.bis_forum && h
          ? (0, z.jsx)(U, {
              children: N(`#SteamNotifications_Comment_NewDiscussion`, h),
            })
          : (0, z.jsxs)(U, { children: [`"`, h, `"`] }));
  let T = N(`#SteamNotifications_Comment`),
    E = null;
  if (d !== void 0 && d > 1) {
    let e = `+` + (d - 1);
    s == 4
      ? (E = (0, z.jsx)(`div`, { className: Wt, children: e }))
      : (T = T + ` ` + e);
  }
  let D = n;
  if (!v) {
    let e = _ ? q : K;
    if (i && Te(o)) {
      let t = o.bhas_friend && s != 1;
      D = (0, z.jsxs)(`div`, {
        style: { position: `relative` },
        children: [
          t && (0, z.jsx)(ie, { className: `A9KSdbG38mc-` }),
          (0, z.jsx)(`img`, { className: e, src: i, onError: b }),
        ],
      });
    } else
      S?.avatar_medium_url &&
        (D = (0, z.jsx)(`img`, {
          className: e,
          src: S.avatar_medium_url,
          onError: b,
        }));
  }
  return _
    ? (0, z.jsx)(G, { ...e, logo: D, icon: e.icon, title: T, body: g })
    : (0, z.jsx)(Y, {
        children: (0, z.jsxs)(B, {
          logo: D,
          ...e,
          children: [
            (0, z.jsx)(V, {
              icon: c,
              title: T,
              timestamp: l,
              location: s,
              fnRenderTimestamp: u,
            }),
            (0, z.jsx)(H, { children: g }),
            ee,
            E,
            p ? (0, z.jsx)(J, { onHide: p }) : null,
          ],
        }),
      });
}
function rn(e) {
  let {
      fallbackLogo: t,
      data: n,
      location: r,
      icon: i,
      timestamp: a,
      fnRenderTimestamp: o,
      onHide: s,
    } = e,
    c = W(r),
    l = n.appid ? { appid: n.appid } : void 0,
    { data: u } = b(l),
    { data: d } = re(l),
    { data: f } = S(l),
    p = an(d, t, c),
    m = l && (!u || !d || !f),
    h = ``,
    g = null;
  if (u) {
    let e = u.name ?? ``;
    ((h = e),
      n.count == 1
        ? c
          ? (h = A(
              `#SteamNotifications_Wishlist_OnSale_Single_Short`,
              (0, z.jsx)(`span`, { children: e }),
              (0, z.jsx)(`bdi`, {
                dir: `ltr`,
                style: { color: `#FFFFFF` },
                children: f?.formatted_final_price,
              }),
            ))
          : (g = A(
              `#SteamNotifications_Wishlist_OnSale_Single`,
              (0, z.jsx)(`bdi`, {
                dir: `ltr`,
                style: { color: `#FFFFFF` },
                children: f?.formatted_final_price,
              }),
            ))
        : n.count == 2
          ? c
            ? (h = N(`#SteamNotifications_Wishlist_OnSale_PlusOne_Short`, e))
            : (g = N(`#SteamNotifications_Wishlist_OnSale_PlusOne`))
          : c
            ? (h = N(
                `#SteamNotifications_Wishlist_OnSale_PlusMany_Short`,
                e,
                n.count - 1,
              ))
            : (g = N(
                `#SteamNotifications_Wishlist_OnSale_PlusMany`,
                n.count - 1,
              )));
  } else h = N(`#SteamNotifications_Wishlist_Generic`);
  return c
    ? (0, z.jsx)(G, {
        ...e,
        logo: p,
        icon: e.icon,
        title: N(`#SteamNotifications_Wishlist`),
        body: h,
      })
    : (0, z.jsx)(Y, {
        children: (0, z.jsxs)(B, {
          logo: p,
          bLoading: m,
          ...e,
          children: [
            (0, z.jsx)(V, {
              icon: i,
              title: N(`#SteamNotifications_Wishlist`),
              timestamp: a,
              location: r,
              fnRenderTimestamp: o,
            }),
            (0, z.jsx)(H, { multiline: !g, children: h }),
            !!g && (0, z.jsx)(U, { children: g }),
            s ? (0, z.jsx)(J, { onHide: s }) : null,
          ],
        }),
      });
}
function an(e, t, n = !1) {
  let [r, i] = I.useState(!1),
    a = () => i(!0);
  if (!e || r)
    return (0, z.jsx)(_, { style: { position: `relative` }, children: t });
  let o = l(e, `community_icon`);
  return n
    ? (0, z.jsx)(_, {
        style: { position: `relative` },
        children: (0, z.jsx)(`img`, { src: o, className: q, onError: a }),
      })
    : (0, z.jsxs)(_, {
        style: { position: `relative` },
        children: [
          (0, z.jsx)(`img`, { className: O(Ut), src: o, onError: a }),
          (0, z.jsx)(`img`, {
            src: o,
            onError: a,
            style: {
              position: `absolute`,
              left: 7,
              top: 7,
              height: 32,
              width: 32,
            },
          }),
        ],
      });
}
function J(e) {
  return (0, z.jsx)(`div`, {
    className: Gt,
    onClick: (t) => {
      (e.onHide(), t.stopPropagation(), t.preventDefault());
    },
    onMouseDown: (e) => {
      (e.stopPropagation(), e.preventDefault());
    },
    children: (0, z.jsx)(me, {}),
  });
}
function Y(e) {
  return (0, z.jsx)(`div`, { className: Kt, children: e.children });
}
var X = null,
  Z = !1;
function on() {
  return ((X ||= new a({ BIsFriend: i() })), X);
}
function sn() {
  let e = f(),
    t = h(),
    n = r(() => on().m_bInitialized);
  return (
    !n && !Z && ((Z = !0), X.Init(d.accountid, e, t).finally(() => (Z = !1))),
    [n, X]
  );
}
function cn(e) {
  let t = null;
  return (be(e) ? (t = pn) : ke(e) ? (t = un) : Cn[e] && (t = Cn[e]), t);
}
function ln(e) {
  let { rollup: t, uimode: n, location: r } = e,
    i = cn(t.type);
  return i
    ? (0, z.jsx)(se, {
        controller: `notification`,
        method: fe(n),
        submethod: c(r),
        children: (0, z.jsx)(i, { ...e }),
      })
    : null;
}
function un(e) {
  let {
      rollup: t,
      onNotificationClick: n,
      location: r,
      uimode: i,
      onHide: a,
    } = e,
    o = $e(t.item.notification_type, t.item.body_data),
    s = Fe(t.type).replace(`k_ESteamNotificationType_`, ``)?.toLowerCase(),
    c = le(o?.link ?? `#`, s);
  return (0, z.jsx)(`a`, {
    href: o?.link ? c : `#`,
    onMouseDown: (e) => n(() => {}, t.item, e),
    children: (0, z.jsx)(Jt, {
      icon: qt(t.type),
      onActivate: () =>
        n(() => {
          o?.link && c && window.location.assign(c);
        }, t.item),
      fallbackLogo: (0, z.jsx)(M, {}),
      location: r,
      eUIMode: i,
      data: o,
      timestamp: t.timestamp,
      nUnread: t.rgunread.length,
      bNewIndicator: F(t.item),
      onHide: a,
    }),
  });
}
function dn(e) {
  let {
      rollup: t,
      onNotificationClick: n,
      location: r,
      uimode: i,
      onHide: a,
    } = e,
    o = `${P.COMMUNITY_BASE_URL}my/gamenotifications/`,
    s = () => n(() => window.location.assign(o), t.item),
    c = (e) => n(() => {}, t.item, e),
    l = L(t);
  return (0, z.jsx)(`a`, {
    href: o,
    onMouseDown: c,
    children: (0, z.jsx)(en, {
      icon: (0, z.jsx)(M, {}),
      fallbackLogo: (0, z.jsx)(ae, {}),
      onActivate: s,
      location: r,
      eUIMode: i,
      data: l,
      timestamp: t.timestamp,
      nUnread: t.rgunread.length,
      bNewIndicator: F(t.item),
      onHide: a,
    }),
  });
}
function fn(e) {
  let {
      steamid: t,
      url: n,
      strTitleLoc: r,
      strBodyLoc: i,
      rollup: a,
      onNotificationClick: s,
      location: c,
      uimode: l,
      onHide: u,
    } = e,
    { data: d } = o(t),
    f = (e) => s(() => {}, a.item, e),
    p = () => s(() => window.location.assign(n), a.item);
  if (!i) return null;
  let m = !d,
    h = N(r, d?.m_strPlayerName ?? ``),
    g = N(i, d?.m_strPlayerName ?? ``);
  return (0, z.jsx)(`a`, {
    href: n,
    onMouseDown: f,
    children: (0, z.jsx)(tn, {
      title: h,
      body: g,
      bDataLoading: m,
      logoUrl: d?.avatar_url_medium,
      icon: (0, z.jsx)(M, {}),
      onActivate: p,
      location: c,
      eUIMode: l,
      timestamp: a.timestamp,
      nUnread: a.rgunread.length,
      bNewIndicator: F(a.item),
      onHide: u,
    }),
  });
}
function pn(e) {
  let t = et(e.rollup.type, e.rollup.item.body_data);
  if (!t) return null;
  let { strTitleLoc: n, strBodyLoc: r, strUrl: i, steamid: a } = t;
  return !a || !n || !r
    ? null
    : (0, z.jsx)(fn, {
        steamid: a,
        url: i,
        strTitleLoc: n,
        strBodyLoc: r,
        ...e,
      });
}
function mn(e) {
  let {
      rollup: t,
      onNotificationClick: n,
      location: r,
      uimode: i,
      onHide: a,
    } = e,
    s = p(),
    c = L(t),
    l = `${P.COMMUNITY_BASE_URL}profiles/${s}/tradeoffers`,
    u = () => n(() => window.location.assign(l), t.item),
    d = (e) => n(() => {}, t.item, e),
    f = D.InitFromAccountID(c, P.EUNIVERSE),
    { data: m } = o(f.GetAccountID());
  return (0, z.jsx)(`a`, {
    href: l,
    onMouseDown: d,
    children: (0, z.jsx)(Yt, {
      logo: (0, z.jsx)(M, {}),
      icon: (0, z.jsx)(j, {}),
      onActivate: u,
      location: r,
      eUIMode: i,
      timestamp: t.timestamp,
      nUnread: t.rgunread.length,
      displayName: m?.m_strPlayerName,
      bNewIndicator: F(t.item),
      onHide: a,
    }),
  });
}
var hn = (e) => {
  let {
      rollup: t,
      onNotificationClick: n,
      location: r,
      uimode: i,
      onHide: a,
    } = e,
    o = `${P.COMMUNITY_BASE_URL}my/tradehistory`;
  return (0, z.jsx)(`a`, {
    href: o,
    onMouseDown: (e) => n(() => {}, t.item, e),
    children: (0, z.jsx)(Xt, {
      logo: (0, z.jsx)(M, {}),
      icon: (0, z.jsx)(j, {}),
      onActivate: () => n(() => window.location.assign(o), t.item),
      location: r,
      eUIMode: i,
      timestamp: t.timestamp,
      nUnread: t.rgunread.length,
      bNewIndicator: F(t.item),
      onHide: a,
    }),
  });
};
function gn(e) {
  let {
      rollup: t,
      onNotificationClick: n,
      location: r,
      uimode: i,
      onHide: a,
    } = e,
    s = p(),
    c = `${P.COMMUNITY_BASE_URL}profiles/${s}/inventory/#pending_gifts`,
    l = () => n(() => window.location.assign(c), t.item),
    u = (e) => n(() => {}, t.item, e),
    d = L(t),
    f = D.InitFromAccountID(d, P.EUNIVERSE),
    { data: m } = o(f.GetAccountID());
  return (0, z.jsx)(`a`, {
    href: c,
    onMouseDown: u,
    children: (0, z.jsx)(Zt, {
      logo: (0, z.jsx)(M, {}),
      icon: (0, z.jsx)(y, {}),
      onActivate: l,
      location: r,
      eUIMode: i,
      timestamp: t.timestamp,
      nUnread: t.rgunread.length,
      senderName: m?.m_strPlayerName,
      bNewIndicator: F(t.item),
      onHide: a,
    }),
  });
}
function _n(e) {
  let {
      rollup: t,
      onNotificationClick: n,
      location: r,
      uimode: i,
      onHide: a,
    } = e,
    c = L(t),
    { data: l } = o(c.responder_steamid),
    u =
      c.package_id > 0
        ? { packageid: c.package_id }
        : { bundleid: c.bundle_id },
    { data: d } = s(u),
    f = d ? `app/${d.appid}` : ``,
    p = `${P.STORE_BASE_URL}${f}`,
    m = () => n(() => window.location.assign(p), t.item),
    h = (e) => n(() => {}, t.item, e),
    g = !l || !d,
    _ = N(`#SteamNotifications_RequestedGameAddedTitle`),
    v = d ? N(`#SteamNotifications_RequestedGameAddedBody`, d.name ?? ``) : ``;
  return (0, z.jsx)(`a`, {
    href: p,
    onMouseDown: h,
    children: (0, z.jsx)(tn, {
      title: _,
      body: v,
      bDataLoading: g,
      logoUrl: l?.avatar_url_medium,
      icon: (0, z.jsx)(M, {}),
      onActivate: m,
      location: r,
      eUIMode: i,
      timestamp: t.timestamp,
      nUnread: t.rgunread.length,
      bNewIndicator: F(t.item),
      onHide: a,
    }),
  });
}
function vn(e) {
  let {
      rollup: t,
      onNotificationClick: n,
      location: r,
      uimode: i,
      onHide: a,
    } = e,
    o = p(),
    s = f(),
    c = Pe(t.item, o, s),
    l = L(t),
    { data: u } = b(l?.appid ? { appid: l.appid } : void 0),
    d = `${P.COMMUNITY_BASE_URL}profiles/${o}/inventory`;
  return (0, z.jsx)(`a`, {
    href: d,
    onMouseDown: (e) => n(() => {}, t.item, e),
    children: (0, z.jsx)($t, {
      appName: u?.name,
      icon: (0, z.jsx)(de, {}),
      fallbackLogo: (0, z.jsx)(M, {}),
      onActivate: () => n(() => window.location.assign(d), t.item),
      location: r,
      eUIMode: i,
      data: l,
      timestamp: t.timestamp,
      nUnread: t.rgunread.length,
      itemState: c,
      bNewIndicator: F(t.item),
      onHide: a,
    }),
  });
}
function yn(e) {
  let {
      rollup: t,
      onNotificationClick: n,
      location: r,
      uimode: i,
      onHide: a,
    } = e,
    s = p(),
    c = `${P.COMMUNITY_BASE_URL}profiles/${s}/friends/pending`,
    l = () => n(() => window.location.assign(c), t.item),
    u = (e) => n(() => {}, t.item, e),
    d = L(t),
    { data: f } = o(d.requestorID);
  return (0, z.jsx)(`a`, {
    href: c,
    onMouseDown: u,
    children: (0, z.jsx)(Qt, {
      fallbackLogo: (0, z.jsx)(v, {}),
      icon: (0, z.jsx)(x, {}),
      onActivate: l,
      location: r,
      eUIMode: i,
      data: d,
      timestamp: t.timestamp,
      nUnread: t.rgunread.length,
      requestorAvatarURL: f?.avatar_url_medium,
      requestorName: f?.m_strPlayerName,
      bNewIndicator: F(t.item),
      onHide: a,
    }),
  });
}
function bn(e) {
  let {
      rollup: t,
      onNotificationClick: n,
      location: r,
      uimode: i,
      onHide: a,
    } = e,
    s = L(t),
    c = p(),
    l = P.COMMUNITY_BASE_URL + t.url,
    u = () => n(() => window.location.assign(l), t.item),
    d = (e) => {
      n(() => {}, t.item, e);
    },
    f = Oe(s) ? s?.account_steam_id?.GetAccountID() : null,
    { data: m } = o(f),
    h = Ne(s) ? s?.owner_steam_id?.GetAccountID() : null,
    { data: g } = o(h),
    _ = s.json_data?.app_id ? { appid: s.json_data?.app_id } : void 0,
    { data: v } = b(_),
    [y, x] = sn(),
    S = y ? x.FilterText(s.account_steam_id.GetAccountID(), s.title) : ``,
    C = y ? x.FilterText(s.account_steam_id.GetAccountID(), s.comment) : ``;
  return (0, z.jsx)(`a`, {
    href: l,
    onMouseDown: d,
    children: (0, z.jsx)(nn, {
      fallbackLogo: (0, z.jsx)(M, {}),
      icon: (0, z.jsx)(he, {}),
      onActivate: u,
      location: r,
      currentUserSteamID: c,
      eUIMode: i,
      data: s,
      timestamp: t.timestamp,
      nUnread: t.rgunread.length,
      postedByAvatarURL: m?.avatar_url_medium,
      postedByDisplayName: m?.m_strPlayerName,
      ownerDisplayName: g?.m_strPlayerName,
      bNewIndicator: F(t.item),
      appName: v?.name,
      onHide: a,
      commentTitle: S,
      commentBody: C,
      bLoading: !y,
    }),
  });
}
function xn(e) {
  let {
      rollup: t,
      onNotificationClick: n,
      location: r,
      uimode: i,
      onHide: a,
    } = e,
    o = L(t),
    { data: s } = b({ appid: o.appid }),
    [c, l] = (0, I.useState)(``),
    u = p();
  return (
    (0, I.useEffect)(() => {
      if (o.count > 1 && o.appids?.length)
        return l(
          P.STORE_BASE_URL +
            `wishlist/profiles/${u}/?wng=${o.appids.toString()}#sort=discount`,
        );
      if (s) return l(P.STORE_BASE_URL + s.store_url_path);
      let e = o.appid ? `?appid=${o.appid}` : ``;
      l(P.STORE_BASE_URL + `wishlist/profiles/${u}/${e}#sort=discount`);
    }, [o, s, u]),
    (0, z.jsx)(`a`, {
      href: c,
      onMouseDown: (e) => n(() => {}, t.item, e),
      children: (0, z.jsx)(rn, {
        fallbackLogo: (0, z.jsx)(M, {}),
        icon: (0, z.jsx)(ce, {}),
        onActivate: () => n(() => window.location.assign(c), t.item),
        location: r,
        data: o,
        timestamp: t.timestamp,
        nUnread: t.rgunread.length,
        eUIMode: i,
        bNewIndicator: F(t.item),
        onHide: a,
      }),
    })
  );
}
function Sn(e) {
  let { url: t, count: n, icon: r, strBody: i, eFeature: a } = e,
    o = w(a);
  return !n || o
    ? null
    : (0, z.jsx)(`a`, {
        href: t,
        className: tt,
        children: (0, z.jsx)(Ot, {
          icon: (0, z.jsx)(r, {}),
          count: n,
          onActivate: () => window.location.assign(t),
          strBody: i,
          eUIMode: 3,
          visible: !0,
        }),
      });
}
var Cn = { 3: bn, 8: xn, 5: yn, 4: vn, 2: gn, 9: mn, 12: dn, 22: _n, 29: hn },
  Q = new Se(),
  wn = ue(function (e) {
    let { bResponsiveHeader: t, notifications: n } = e;
    I.useEffect(() => {
      n && !Q.m_bLoaded && Q.ProcessNewNotificationPayload(n);
    }, [n]);
    let r = f();
    (0, I.useEffect)(() => {
      (Q.setTransport(r), (window.RefreshSteamNotifications = () => Fn(r)));
    }, [r]);
    let i = $();
    return t
      ? (0, z.jsxs)(z.Fragment, {
          children: [(0, z.jsx)(Nn, {}), (0, z.jsx)(kn, {})],
        })
      : (0, z.jsx)(En, { nTotalUnviewed: i.nUnviewed });
  });
function $() {
  return r(() => ({
    notifications: Q.m_rgNotificationRollups,
    summary: Q.m_summary,
    loaded: Q.m_bLoaded,
    nUnviewed: Q.m_nUnviewed,
  }));
}
function Tn() {
  let e = $(),
    t = p(),
    { data: n } = g(t),
    r = C(),
    i = n?.settings;
  return e.notifications.filter((e) => !Ee(e.type, i, r) && !xe(e.item));
}
function En(e) {
  let { nTotalUnviewed: t } = e,
    n = I.useRef(null),
    r = Tn(),
    [i, a] = I.useState(Je);
  I.useEffect(() => {
    n.current ||
      ((n.current = te(
        (0, z.jsx)(Dn, { popupRef: n }),
        document.getElementById(`green_envelope_menu_root`),
        {
          bPreferPopLeft: !0,
          bOverlapHorizontal: !0,
          strClassName: `GreenEnvelopeMenu`,
        },
      )),
      n.current.Hide());
    let e = document.getElementById(`header_notification_link`);
    (e && (e.style.cssText = `background-color: rgba(0,0,0,0)`),
      window.setTimeout(() => a(null), 2e3));
  }, []);
  let o = () => {
      n.current?.visible ||
        (n.current?.Show(),
        r.findIndex((e) => !e.item.viewed) != -1 && Q.MarkAllItemsViewed());
    },
    s = I.useCallback(
      (e) => {
        !e && n.current?.visible && n.current.Hide();
      },
      [n],
    );
  return (0, z.jsx)(ge, {
    trigger: `repeated`,
    onVisibilityChange: s,
    children: (0, z.jsx)(`button`, {
      onClick: o,
      id: `green_envelope_menu_root`,
      className: O(We, t ? qe : Ke, i),
      children: (0, z.jsx)(m, {
        className: Ge,
        "aria-label": N(`#NotificationsMenu_Title`),
      }),
    }),
  });
}
var Dn = (e) => {
    let { popupRef: t } = e,
      n = I.useRef(null),
      [r, i] = I.useState(!1);
    I.useEffect(() => {
      i(n.current != null && n.current?.scrollHeight > n.current?.clientHeight);
    }, [n.current?.scrollHeight, r]);
    let a = r ? void 0 : ze;
    return (0, z.jsxs)(`div`, {
      className: Ie,
      onClick: () => t?.current?.Hide(),
      children: [
        (0, z.jsx)(On, {}),
        (0, z.jsxs)(`div`, {
          className: O(Re, a),
          ref: n,
          children: [
            (0, z.jsx)(Nn, {}),
            (0, z.jsx)(jn, {}),
            (0, z.jsx)(Pn, {}),
          ],
        }),
      ],
    });
  },
  On = () => {
    let e = `${P.COMMUNITY_BASE_URL}profiles/${d.steamid}/notifications`;
    return (0, z.jsxs)(`div`, {
      className: O(Be),
      children: [
        (0, z.jsx)(`div`, {
          className: He,
          children: N(`#NotificationsMenu_Title`),
        }),
        (0, z.jsx)(`a`, {
          href: e,
          children: (0, z.jsx)(`div`, {
            className: Ue,
            children: N(`#NotificationsMenu_ViewAll`),
          }),
        }),
      ],
    });
  },
  kn = () => {
    let e = `${P.COMMUNITY_BASE_URL}profiles/${d.steamid}/notifications`;
    return (0, z.jsx)(`div`, {
      className: O(Be, Ve),
      children: (0, z.jsx)(`a`, {
        href: e,
        children: (0, z.jsx)(`div`, {
          className: Ue,
          children: N(`#NotificationsMenu_ViewAll`),
        }),
      }),
    });
  };
function An(e, t, n) {
  (t.read ||
    (n && n.button != 0 && n.button != 1) ||
    !t.notification_id ||
    Q.MarkItemRead(t.notification_id),
    e());
}
function jn() {
  let e = Tn();
  return e.length == 0
    ? null
    : (0, z.jsx)(`div`, {
        className: Le,
        children: e.map((e, t) =>
          (0, z.jsx)(
            ln,
            { rollup: e, onNotificationClick: An, uimode: 3, location: 3 },
            t,
          ),
        ),
      });
}
var Mn = [
  {
    fnUrl: () =>
      `${P.COMMUNITY_BASE_URL}profiles/${d.steamid}/inventory/#pending_gifts`,
    countItem: `pending_gifts`,
    icon: y,
    fnLocalizeBody: (e) => k(`#Notification_NewGiftsPinned_Body`, e),
    feature: 1,
  },
  {
    fnUrl: () => `${P.COMMUNITY_BASE_URL}profiles/${d.steamid}/home/invites`,
    countItem: `pending_invites`,
    icon: x,
    fnLocalizeBody: (e) => k(`#Notification_FriendInvitePinned_Body`, e),
    feature: 4,
  },
  {
    fnUrl: () =>
      `${P.COMMUNITY_BASE_URL}profiles/${d.steamid}/notifications#comments`,
    countItem: `comments`,
    icon: he,
    fnLocalizeBody: (e) => k(`#Notification_NewCommentPinned_Body`, e),
    feature: 2,
  },
  {
    fnUrl: () => `${P.COMMUNITY_BASE_URL}profiles/${d.steamid}/inventory`,
    countItem: `inventory_items`,
    icon: de,
    fnLocalizeBody: (e) => k(`#Notification_NewItemAnnouncementPinned_Body`, e),
    feature: 3,
  },
  {
    fnUrl: () => `${P.COMMUNITY_BASE_URL}profiles/${d.steamid}/tradeoffers`,
    countItem: `trade_offers`,
    icon: j,
    fnLocalizeBody: (e) => k(`#Notification_NewTradeOffersPinned_Body`, e),
    feature: 6,
  },
  {
    fnUrl: () =>
      `${P.COMMUNITY_BASE_URL}profiles/${d.steamid}/gamenotifications`,
    countItem: `async_game_updates`,
    icon: ae,
    fnLocalizeBody: (e) => k(`#Notification_NewAsyncGamePinned_Body`, e),
  },
  {
    fnUrl: () => `${P.COMMUNITY_BASE_URL}my/moderatormessages`,
    countItem: `moderator_messages`,
    icon: ne,
    fnLocalizeBody: (e) => k(`#Notification_NewModeratorMessagePinned_Body`, e),
    feature: 2,
  },
  {
    fnUrl: () => `${P.HELP_BASE_URL}wizard/HelpRequests`,
    countItem: `help_request_replies`,
    icon: pe,
    fnLocalizeBody: (e) =>
      k(`#Notification_NewHelpRequestRepliesPinned_Body`, e),
  },
  {
    fnUrl: () =>
      `${P.STORE_BASE_URL}account/familymanagement/join?ft=${d.steamid}`,
    countItem: `family_invites`,
    icon: M,
    fnLocalizeBody: (e) => k(`#Notification_FamilyInvitePinned_Body`, e),
  },
];
function Nn() {
  let e = $();
  return (0, z.jsx)(z.Fragment, {
    children: Mn.map((t) =>
      (0, z.jsx)(
        Sn,
        {
          url: t.fnUrl(),
          count: e.summary[t.countItem],
          icon: t.icon,
          strBody: t.fnLocalizeBody(e.summary[t.countItem]),
          eFeature: t.feature,
        },
        t.countItem,
      ),
    ),
  });
}
function Pn() {
  return (0, z.jsxs)(`div`, {
    className: Ye,
    children: [
      (0, z.jsx)(`div`, {
        className: Xe,
        children: N(`#NotificationsList_EmptyTitle_New`),
      }),
      (0, z.jsx)(`div`, {
        className: Ze,
        children: N(`#NotificationsList_EmptyBody`),
      }),
    ],
  });
}
async function Fn(e) {
  let t = null;
  try {
    t = await Ae(e, d.steamid, ee(P.LANGUAGE), void 0, !1, !1);
  } catch {}
  t && Q.ProcessNewNotificationPayload(t);
}
export { wn as GreenEnvelope, wn as default, $ as useSteamNotifications };
