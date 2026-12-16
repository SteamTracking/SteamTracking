/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n, l as r } from "./chunk~01cfc309bf.js";
import { n as i, t as a } from "./chunk~a0dd05a569.js";
import { n as o } from "./chunk~d382bdf2cf.js";
import {
  Ab as s,
  Ac as c,
  Eb as l,
  Gb as u,
  Gy as d,
  Ii as f,
  KS as p,
  Li as m,
  Lx as h,
  M as g,
  Mc as _,
  P as v,
  Po as y,
  Qc as b,
  Sc as x,
  St as ee,
  Tl as S,
  Vb as C,
  Vy as w,
  Wy as T,
  Xb as E,
  YS as te,
  Yr as D,
  _b as ne,
  _c as O,
  al as k,
  bt as re,
  co as ie,
  cs as ae,
  el as oe,
  hs as se,
  is as ce,
  iy as A,
  j as le,
  jb as j,
  jo as ue,
  ly as M,
  my as de,
  po as fe,
  qS as pe,
  rs as me,
  sy as he,
  wd as ge,
  xc as _e,
  zx as N,
} from "./main.js";
import { n as ve } from "./chunk~437071091c.js";
import {
  _ as ye,
  a as be,
  c as xe,
  d as Se,
  f as Ce,
  g as we,
  h as Te,
  i as Ee,
  l as De,
  m as Oe,
  n as ke,
  o as Ae,
  p as je,
  r as Me,
  s as Ne,
  t as Pe,
  u as P,
  v as Fe,
  y as Ie,
} from "./chunk~f169880238.js";
var F = e(t()),
  Le = `wiJqXTPU468-`,
  Re = `hioRg1nXJCQ-`,
  ze = `_0aFiUekNE6I-`,
  Be = `_6CRZVgXX8WU-`,
  Ve = `-RS5MjpS9jg-`,
  He = `VCr0rtJhkqE-`,
  Ue = `_251Yq-pwxUA-`,
  We = `L0aJl-TTCO0-`,
  Ge = `jw00MnpI46s-`,
  Ke = `yV0P89CB4mg-`,
  qe = `d2UeLuiq6xY-`,
  Je = `EJrQKVkzhjk-`,
  Ye = `M7XVUF5aHZw-`,
  Xe = `GDByqt7FPpw-`,
  Ze = `wDxGI9lKYwM-`,
  Qe = `bhbnhf7x6FA-`;
function $e(e) {
  if (!e) return;
  let t = typeof e == `string` ? e : e.locString,
    n = typeof e == `string` ? [] : e.params || [];
  if (t) return t[0] === `#` ? l(t, ...n) : t;
}
function et(e, t) {
  return F.useMemo(() => {
    if (e === void 0) return null;
    let n = Oe(e),
      r = ye(t);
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
      display_name: $e(i),
      title: $e(a),
      body: $e(o),
      image: s,
      link: c,
    };
  }, [t, e]);
}
function tt(e, t) {
  return F.useMemo(() => {
    let n = we(e),
      r = ye(t);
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
function I(e) {
  return F.useMemo(() => (Ne(e.type) ? Te(e) : null), [e]);
}
var nt = `xKH6brPrFV4-`,
  rt = `TGHZjszXouA-`,
  it = `_6e5Lw2oBEA8-`,
  at = `WRvk-2z-S7U-`,
  ot = `nvOZwARKtWQ-`,
  st = `XA47jRZ-kl4-`,
  L = `_5TOP1rhjK9g-`,
  ct = `cfYT-RvHPnk-`,
  lt = `X7vR4UwyQ10-`,
  ut = `YhW9H-T-Hto-`,
  dt = `uxNRiRH0W-8-`,
  ft = `ts49d7c2wyQ-`,
  pt = `_4wHdhfSncuQ-`,
  mt = `_3GiOMfMgSIk-`,
  ht = `rnSSdvjnnIY-`,
  gt = `PqHuV1F7Sv8-`,
  _t = `YR06jcjcqq0-`,
  vt = `N-3dV6EGIb0-`,
  yt = `_8dzP2cjjs8I-`,
  bt = `_78CF9aUvUeY-`,
  xt = `iq-v-asRRbU-`,
  St = `BIeyjH0P840-`,
  Ct = `rreXhb5OR24-`,
  wt = `ohF5M-dbfvU-`,
  Tt = `FSYcqMA13Ys-`,
  Et = `oFu8pAhMtAE-`,
  Dt = `dNwwI424aTg-`,
  R = n();
function Ot(e) {
  let { onActivate: t, icon: n, body: r, eUIMode: i, classNames: a } = e,
    o = t,
    s = ot;
  return (
    i == 7 ? (s = vt) : i == 3 && (s = _t),
    (s = b(s, a)),
    (0, R.jsx)(k, {
      className: s,
      onActivate: o,
      children: (0, R.jsx)(`div`, {
        className: L,
        children: (0, R.jsxs)(`div`, {
          className: pt,
          children: [(0, R.jsx)(`span`, { className: lt, children: n }), r],
        }),
      }),
    })
  );
}
function kt(e) {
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
    : (0, R.jsx)(Ot, {
        icon: n,
        body: i,
        onActivate: r,
        eUIMode: o,
        classNames: s,
        visible: c,
      });
}
function z(e) {
  let {
      nUnread: t,
      location: n,
      eUIMode: r,
      bLoading: i,
      footer: a,
      bNewIndicator: o,
    } = e,
    [s, c] = F.useState(+!!i),
    [l, u] = F.useState(void 0);
  (F.useEffect(() => {
    s == 1 && !i ? c(2) : s == 2 && i && c(1);
  }, [s, i]),
    F.useEffect(() => {
      let e = window.setTimeout(() => c(0), 2e4);
      return () => window.clearTimeout(e);
    }, []),
    F.useEffect(() => {
      t && t > 0 && l !== `_78CF9aUvUeY-` && n != 2 && n != 1
        ? u(bt)
        : !t && l == `_78CF9aUvUeY-` && u(yt);
    }, [t, n, l]));
  let d = e.onActivate;
  ((d ||= () => console.log(`Missing activate function`)),
    s == 1 && (d = void 0));
  let f = at;
  n == 4 ? (f = mt) : n == 2 ? (f = gt) : (r == 7 || r == 3) && (f = ht);
  let p = null;
  if (s != 0 && n != 2 && n != 1) {
    let e = s == 2 ? Ct : null;
    p = (0, R.jsxs)(`div`, {
      className: b(St, e),
      children: [
        (0, R.jsx)(`div`, { className: b(st, wt) }),
        (0, R.jsxs)(`div`, {
          className: L,
          children: [
            (0, R.jsx)(`div`, { className: b(ct, Et) }),
            (0, R.jsx)(`div`, { className: b(xt, Tt) }),
          ],
        }),
      ],
    });
  }
  return (0, R.jsxs)(k, {
    onActivate: d,
    className: rt,
    onOptionsButton: e.onOptionsButton,
    onOptionsActionDescription: e.onOptionsButtonDesc,
    children: [
      (0, R.jsxs)(`div`, {
        className: b(f, l),
        children: [
          (0, R.jsx)(`div`, { className: st, children: e.logo }),
          e.personaStatus &&
            (0, R.jsx)(`div`, {
              className: b(`ZQ9KB1rwRQg-`, e.personaStatus),
            }),
          (0, R.jsx)(`div`, { className: L, children: e.children }),
          p,
          o && (0, R.jsx)(At, { location: n }),
        ],
      }),
      a || null,
    ],
  });
}
function At(e) {
  let { location: t } = e;
  return t == 3
    ? (0, R.jsx)(`div`, { className: Dt, children: (0, R.jsx)(ue, {}) })
    : null;
}
function B(e) {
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
    (s = i == 4 ? Nt : (a ?? Pt)),
    (0, R.jsxs)(`div`, {
      className: ct,
      children: [
        (0, R.jsx)(jt, { icon: t }),
        !!n && (0, R.jsx)(Mt, { title: n }),
        o && s({ timestamp: r }),
      ],
    })
  );
}
function jt(e) {
  return (0, R.jsxs)(R.Fragment, {
    children: [
      !!e.icon &&
        (0, R.jsx)(`div`, { className: `X7vR4UwyQ10-`, children: e.icon }),
      ` `,
    ],
  });
}
function Mt(e) {
  return (0, R.jsx)(`div`, { className: ut, children: e.title });
}
function V(e) {
  let t = b(dt, e.multiline && `ho1ru92H8AU-`);
  return (0, R.jsx)(`div`, { className: t, children: e.children });
}
function H(e) {
  let t = b(ft, e.multiline && `ho1ru92H8AU-`);
  return (0, R.jsx)(`div`, { className: t, children: e.children });
}
function Nt(e) {
  if (e.timestamp === void 0) return null;
  let t = new Date(),
    n = new Date(e.timestamp * 1e3),
    r = C(e.timestamp);
  return (
    E(t, n) || (r = u(e.timestamp, !1, !1, !1) + ` ` + r),
    (0, R.jsx)(`div`, { className: it, children: r })
  );
}
function Pt(e) {
  if (e.timestamp === void 0) return null;
  let t = new Date(),
    n = new Date(e.timestamp * 1e3),
    r = E(t, n) ? C(e.timestamp) : u(e.timestamp, !1, !1, !1);
  return (0, R.jsx)(`div`, { className: it, children: r });
}
function U(e) {
  return e == 1;
}
function Ft(e, t) {
  return F.useCallback(
    (n) => {
      (e && e(n), t && t());
    },
    [e, t],
  );
}
var It = `vjeKRorxqWY-`,
  Lt = `UWjdKshdhD8-`,
  Rt = `RZ1644uUH-k-`,
  zt = `_5LTIC-a3DVw-`,
  Bt = `BXKoUPp7c7k-`,
  Vt = `kg8VJS07NZk-`,
  Ht = `_8zZun04K77E-`,
  Ut = `rK6Z0uFfmRo-`;
function W(e) {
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
    p = Ft(t, n);
  return (
    d &&
      f &&
      (o = j(
        f,
        (0, R.jsx)(`span`, { className: Ht, children: o }),
        (0, R.jsx)(`span`, { className: Ut, children: d }),
      )),
    (0, R.jsxs)(k, {
      className: b(Vt, !l && !d && `_5OrWG-2Mx14-`, c),
      onActivate: p,
      onMouseDown: (e) => {
        e.button == 1 && n && n();
      },
      children: [
        (0, R.jsx)(`div`, { className: Bt, children: r }),
        e.personaStatus &&
          (0, R.jsx)(`div`, { className: b(`f0Hsd0awDV4-`, s) }),
        (0, R.jsxs)(`div`, {
          className: b(It, u && `Dcsg7SLpVF8-`),
          children: [
            (0, R.jsxs)(`div`, {
              className: Lt,
              children: [
                !!i &&
                  (0, R.jsx)(`div`, { className: `q9vQBNOskjU-`, children: i }),
                (0, R.jsx)(`div`, { className: Rt, children: a }),
              ],
            }),
            (0, R.jsx)(`div`, {
              className: b(zt, !!d && `Mx1dwYBxHfo-`),
              children: o,
            }),
          ],
        }),
      ],
    })
  );
}
var G = `wtEvuR05t3A-`,
  Wt = `JxEGxPRLYiU-`,
  K = `QEIVNNUa9hM-`,
  Gt = `GYEm-fQU5e0-`,
  Kt = `jkcoKzEvvVE-`,
  qt = `Z-UOt0JU-rA-`;
function Jt(e) {
  switch (e) {
    case 6:
      return (0, R.jsx)(x, {});
    case 11:
      return (0, R.jsx)(_e, {});
    default:
      return (0, R.jsx)(O, {});
  }
}
function Yt(e) {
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
    { data: u } = M(l),
    { data: d } = A(l),
    f = n?.display_name ?? ``,
    p = n?.title ?? n?.body,
    m = n?.title ? n.body : null,
    h = U(r),
    g = l && (!u || !d),
    [_, v] = F.useState(!1),
    y = () => v(!0),
    b = null;
  if (c) b = q(d, t, h);
  else {
    let e = h ? K : G;
    b =
      n?.image && !_
        ? (0, R.jsx)(`img`, { className: e, src: n.image, onError: y })
        : t;
  }
  return h
    ? (0, R.jsx)(W, { ...e, logo: b, icon: i, title: f, body: p })
    : (0, R.jsx)(Y, {
        children: (0, R.jsxs)(z, {
          logo: b,
          bLoading: g,
          ...e,
          children: [
            (0, R.jsx)(B, {
              icon: i,
              title: f,
              timestamp: a,
              location: r,
              fnRenderTimestamp: o,
            }),
            (0, R.jsx)(V, { multiline: !m, children: p }),
            !!m && (0, R.jsx)(H, { children: m }),
            s ? (0, R.jsx)(J, { onHide: s }) : null,
          ],
        }),
      });
}
function Xt(e) {
  let {
      displayName: t,
      location: n,
      icon: r,
      timestamp: i,
      fnRenderTimestamp: a,
      onHide: o,
    } = e,
    s = U(n),
    c = l(`#SteamNotifications_TradeOffer_Title`),
    u = s
      ? l(`#SteamNotifications_TradeOffer_Body_Short`, t ?? ``)
      : l(`#SteamNotifications_TradeOffer_Body`),
    d = l(`#SteamNotifications_TradeOffer_Description`, t ?? ``),
    f = !t;
  return s
    ? (0, R.jsx)(W, { ...e, logo: e.logo, icon: e.icon, title: c, body: u })
    : (0, R.jsx)(Y, {
        children: (0, R.jsxs)(z, {
          bLoading: f,
          ...e,
          children: [
            (0, R.jsx)(B, {
              icon: r,
              title: c,
              timestamp: i,
              location: n,
              fnRenderTimestamp: a,
            }),
            (0, R.jsx)(V, { children: u }),
            (0, R.jsx)(H, { children: d }),
            o ? (0, R.jsx)(J, { onHide: o }) : null,
          ],
        }),
      });
}
var Zt = (e) => {
  let {
      location: t,
      icon: n,
      timestamp: r,
      fnRenderTimestamp: i,
      onHide: a,
    } = e,
    o = U(t),
    s = l(`#SteamNotifications_TradeReversal_Title`),
    c = l(
      o
        ? `#SteamNotifications_TradeReversal_Body_Short`
        : `#SteamNotifications_TradeReversal_Body`,
    ),
    u = l(`#SteamNotifications_TradeReversal_Description`);
  return o
    ? (0, R.jsx)(W, { ...e, logo: e.logo, icon: e.icon, title: s, body: c })
    : (0, R.jsx)(Y, {
        children: (0, R.jsxs)(z, {
          ...e,
          children: [
            (0, R.jsx)(B, {
              icon: n,
              title: s,
              timestamp: r,
              location: t,
              fnRenderTimestamp: i,
            }),
            (0, R.jsx)(V, { children: c }),
            (0, R.jsx)(H, { children: u }),
            a ? (0, R.jsx)(J, { onHide: a }) : null,
          ],
        }),
      });
};
function Qt(e) {
  let {
      senderName: t,
      location: n,
      icon: r,
      timestamp: i,
      fnRenderTimestamp: a,
      onHide: o,
    } = e,
    s = U(n),
    c = s
      ? l(`#Notification_GiftReceived_Body_Short`, t ?? ``)
      : l(`#Notification_GiftReceived_Body`),
    u = t ? l(`#Notification_GiftReceived_Description`, t) : null,
    d = l(`#Notification_GiftReceived_Title`),
    f = !t;
  return s
    ? (0, R.jsx)(W, { ...e, logo: e.logo, icon: e.icon, title: d, body: c })
    : (0, R.jsx)(Y, {
        children: (0, R.jsxs)(z, {
          bLoading: f,
          ...e,
          children: [
            (0, R.jsx)(B, {
              icon: r,
              title: d,
              timestamp: i,
              location: n,
              fnRenderTimestamp: a,
            }),
            (0, R.jsx)(V, { multiline: !u, children: c }),
            !!u && (0, R.jsx)(H, { children: u }),
            o ? (0, R.jsx)(J, { onHide: o }) : null,
          ],
        }),
      });
}
function $t(e) {
  let {
      requestorName: t,
      requestorAvatarURL: n,
      fallbackLogo: r,
      data: i,
      location: a,
      icon: o,
      timestamp: s,
      fnRenderTimestamp: c,
      onHide: u,
    } = e,
    d = U(a),
    f = ``;
  t && i.state == 2
    ? (f = l(`#SteamNotifications_FriendInvite_Description_AwaitingResponse`))
    : t && i.state == 3
      ? (f = l(`#SteamNotifications_FriendInvite_Description_Friends`))
      : t && (f = l(`#SteamNotifications_FriendInvite_Description`));
  let [p, m] = F.useState(!1),
    h = () => m(!0),
    g = r;
  if (n && !p) {
    let e = i.state == 3 && a != 1,
      t = d ? K : G;
    g = (0, R.jsxs)(k, {
      style: { position: `relative` },
      children: [
        e && (0, R.jsx)(me, { className: `A9KSdbG38mc-` }),
        (0, R.jsx)(`img`, { className: t, src: n, onError: h }),
      ],
    });
  }
  let _ = t || l(`#SteamNotifications_FriendInvite_Body_Generic`),
    v = !t;
  return d
    ? (0, R.jsx)(W, {
        ...e,
        logo: g,
        icon: e.icon,
        title: l(`#Notification_FriendInvite_Title`),
        body: _,
      })
    : (0, R.jsx)(Y, {
        children: (0, R.jsxs)(z, {
          logo: g,
          bLoading: v,
          ...e,
          children: [
            (0, R.jsx)(B, {
              icon: o,
              title: l(`#Notification_FriendInvite_Title`),
              timestamp: s,
              location: a,
              fnRenderTimestamp: c,
            }),
            (0, R.jsx)(V, { multiline: !f, children: _ }),
            !!f && (0, R.jsx)(H, { children: f }),
            u ? (0, R.jsx)(J, { onHide: u }) : null,
          ],
        }),
      });
}
function en(e) {
  let {
      itemState: t,
      fallbackLogo: n,
      data: r,
      location: i,
      icon: a,
      timestamp: o,
      appName: s,
      fnRenderTimestamp: c,
      nUnread: u,
      onHide: d,
    } = e,
    [f, p] = F.useState(!1),
    m = () => p(!0),
    g = U(i),
    _ = n;
  if (t?.icon_url && !f) {
    let e = `${h.COMMUNITY_CDN_URL}economy/image/${t.icon_url}`,
      n = t.background_color ? `#` + t.background_color : null,
      r = g ? K : G;
    _ = (0, R.jsx)(k, {
      style: { position: `relative` },
      children: (0, R.jsx)(`img`, {
        className: r,
        style: { backgroundColor: n ?? void 0, justifyContent: `center` },
        src: e,
        onError: m,
      }),
    });
  }
  let v = r.appid == 753,
    y = null;
  if (u !== void 0 && u > 1) {
    let e = u - 1;
    y = v
      ? l(`#Notification_Item_RollupMore_Steam`, e)
      : s
        ? l(`#Notification_Item_RollupMore_GameName`, e, s)
        : l(`#Notification_Item_RollupMore`, e);
  } else s && (y = v ? s : l(`#Notification_Item_Single_GameName`, s));
  let b = t?.name ? t.name : l(`#Notification_Item_Body_Generic`),
    x = !t;
  if (g) {
    let t = ``;
    return (
      (t = s
        ? l(
            u > 1
              ? `#Notification_Item_Body_Short_Plural`
              : `#Notification_Item_Body_Short`,
            s,
          )
        : l(`#Notification_Item_Body_Generic`)),
      (0, R.jsx)(W, {
        ...e,
        logo: _,
        icon: e.icon,
        title: l(`#Notification_ItemAnnouncement_Body`),
        body: t,
      })
    );
  }
  return (0, R.jsx)(Y, {
    children: (0, R.jsxs)(z, {
      logo: _,
      bLoading: x,
      ...e,
      children: [
        (0, R.jsx)(B, {
          icon: a,
          title: l(`#Notification_ItemAnnouncement_TitleLong`),
          timestamp: o,
          location: i,
          fnRenderTimestamp: c,
        }),
        (0, R.jsx)(V, { multiline: !y, children: b }),
        !!y && (0, R.jsx)(H, { children: y }),
        d ? (0, R.jsx)(J, { onHide: d }) : null,
      ],
    }),
  });
}
function tn(e) {
  let {
      fallbackLogo: t,
      data: n,
      location: r,
      icon: i,
      timestamp: a,
      fnRenderTimestamp: o,
      onHide: s,
    } = e,
    c = U(r),
    u = n.appid ? { appid: n.appid } : void 0,
    { data: d } = M(u),
    { data: f } = A(u),
    p = q(f, t, c),
    m = u && (!d || !f),
    h = ``;
  return (
    n.state == 1
      ? (h =
          c && d?.name
            ? l(`#SteamNotification_AsyncGame_Action_Short`, d.name)
            : l(`#SteamNotification_AsyncGame_Action`))
      : n.state == 2 &&
        (h =
          c && d?.name
            ? l(`#SteamNotification_AsyncGame_Done_Short`, d.name)
            : l(`#SteamNotification_AsyncGame_Done`)),
    c
      ? (0, R.jsx)(W, {
          ...e,
          logo: p,
          icon: e.icon,
          title: l(`#SteamNotification_AsyncGame_Title`),
          body: h,
        })
      : (0, R.jsx)(Y, {
          children: (0, R.jsxs)(z, {
            logo: p,
            bLoading: m,
            ...e,
            children: [
              (0, R.jsx)(B, {
                icon: i,
                title: l(`#SteamNotification_AsyncGame_Title`),
                timestamp: a,
                location: r,
                fnRenderTimestamp: o,
              }),
              (0, R.jsx)(V, { children: h }),
              (0, R.jsx)(H, { children: d?.name }),
              s ? (0, R.jsx)(J, { onHide: s }) : null,
            ],
          }),
        })
  );
}
function nn(e) {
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
    f = U(s),
    p = f ? K : G,
    m = (0, R.jsx)(k, {
      style: { position: `relative` },
      children: (0, R.jsx)(`img`, {
        className: p,
        style: { justifyContent: `center` },
        src: r,
      }),
    });
  return f
    ? (0, R.jsx)(W, {
        logo: m,
        icon: e.icon,
        title: t,
        body: n,
        onActivate: u,
        personaStatus: d,
      })
    : (0, R.jsx)(Y, {
        children: (0, R.jsxs)(z, {
          logo: m,
          bLoading: i,
          onActivate: u,
          personaStatus: d,
          ...e,
          children: [
            (0, R.jsx)(B, {
              icon: a,
              title: t,
              timestamp: c,
              location: s,
              fnRenderTimestamp: l,
            }),
            (0, R.jsx)(V, { multiline: !0, children: n }),
            o ? (0, R.jsx)(J, { onHide: o }) : null,
          ],
        }),
      });
}
function rn(e) {
  let {
      currentUserSteamID: t,
      fallbackLogo: n,
      postedByDisplayName: r,
      postedByAvatarURL: i,
      ownerDisplayName: a,
      data: o,
      location: s,
      icon: c,
      timestamp: u,
      fnRenderTimestamp: d,
      nUnread: f,
      appName: p,
      onHide: m,
      commentTitle: h,
      commentBody: g,
    } = e,
    _ = h,
    v = U(s),
    [y, b] = F.useState(!1),
    x = () => b(!0),
    [ee, S] = ve(o.bclan_account ? o.owner_steam_id?.GetAccountID() : void 0),
    C = be(o) ? r : null,
    w = Me(o) ? a : null;
  o.comment_type == 10
    ? (_ =
        o.owner_steam_id?.ConvertTo64BitString() == t
          ? s == 4 && C
            ? l(`#SteamNotifications_Comment_Your_Profile_By`, C)
            : l(`#SteamNotifications_Comment_Your_Profile`)
          : w
            ? s == 4 && C
              ? l(`#SteamNotifications_Comment_Player_Profile_By`, C, w)
              : l(`#SteamNotifications_Comment_Player_Profile`, w)
            : l(`#SteamNotifications_Comment_Profile`))
    : o.comment_type == 5 && o.json_data?.file_type == 5
      ? (_ =
          o.owner_steam_id?.ConvertTo64BitString() == t
            ? p
              ? l(`#SteamNotifications_Comment_Your_Screenshot_Game`, p)
              : l(`#SteamNotifications_Comment_Your_Screenshot`)
            : p
              ? l(`#SteamNotifications_Comment_Screenshot_Game`, p)
              : l(`#SteamNotifications_Comment_Screenshot`))
      : !_ && o.json_data?.title && (_ = o.json_data.title);
  let T = null;
  o.brate_limited
    ? (_ =
        o.comment_type == 7 && o.bis_forum && g
          ? l(`#SteamNotifications_Comment_RateLimited_Forum`, g)
          : l(`#SteamNotifications_Comment_RateLimited`))
    : (T =
        o.comment_type == 7 && o.bis_forum && g
          ? (0, R.jsx)(H, {
              children: l(`#SteamNotifications_Comment_NewDiscussion`, g),
            })
          : (0, R.jsxs)(H, { children: [`"`, g, `"`] }));
  let E = l(`#SteamNotifications_Comment`),
    te = null;
  if (f !== void 0 && f > 1) {
    let e = `+` + (f - 1);
    s == 4
      ? (te = (0, R.jsx)(`div`, { className: Gt, children: e }))
      : (E = E + ` ` + e);
  }
  let D = n;
  if (!y) {
    let e = v ? K : G;
    if (i && Ee(o)) {
      let t = o.bhas_friend && s != 1;
      D = (0, R.jsxs)(`div`, {
        style: { position: `relative` },
        children: [
          t && (0, R.jsx)(me, { className: `A9KSdbG38mc-` }),
          (0, R.jsx)(`img`, { className: e, src: i, onError: x }),
        ],
      });
    } else
      S?.avatar_medium_url &&
        (D = (0, R.jsx)(`img`, {
          className: e,
          src: S.avatar_medium_url,
          onError: x,
        }));
  }
  return v
    ? (0, R.jsx)(W, { ...e, logo: D, icon: e.icon, title: E, body: _ })
    : (0, R.jsx)(Y, {
        children: (0, R.jsxs)(z, {
          logo: D,
          ...e,
          children: [
            (0, R.jsx)(B, {
              icon: c,
              title: E,
              timestamp: u,
              location: s,
              fnRenderTimestamp: d,
            }),
            (0, R.jsx)(V, { children: _ }),
            T,
            te,
            m ? (0, R.jsx)(J, { onHide: m }) : null,
          ],
        }),
      });
}
function an(e) {
  let {
      fallbackLogo: t,
      data: n,
      location: r,
      icon: i,
      timestamp: a,
      fnRenderTimestamp: o,
      onHide: s,
    } = e,
    c = U(r),
    u = n.appid ? { appid: n.appid } : void 0,
    { data: d } = M(u),
    { data: f } = A(u),
    { data: p } = he(u),
    m = q(f, t, c),
    h = u && (!d || !f || !p),
    g = ``,
    _ = null;
  if (d) {
    let e = d.name ?? ``;
    ((g = e),
      n.count == 1
        ? c
          ? (g = j(
              `#SteamNotifications_Wishlist_OnSale_Single_Short`,
              (0, R.jsx)(`span`, { children: e }),
              (0, R.jsx)(`bdi`, {
                dir: `ltr`,
                style: { color: `#FFFFFF` },
                children: p?.formatted_final_price,
              }),
            ))
          : (_ = j(
              `#SteamNotifications_Wishlist_OnSale_Single`,
              (0, R.jsx)(`bdi`, {
                dir: `ltr`,
                style: { color: `#FFFFFF` },
                children: p?.formatted_final_price,
              }),
            ))
        : n.count == 2
          ? c
            ? (g = l(`#SteamNotifications_Wishlist_OnSale_PlusOne_Short`, e))
            : (_ = l(`#SteamNotifications_Wishlist_OnSale_PlusOne`))
          : c
            ? (g = l(
                `#SteamNotifications_Wishlist_OnSale_PlusMany_Short`,
                e,
                n.count - 1,
              ))
            : (_ = l(
                `#SteamNotifications_Wishlist_OnSale_PlusMany`,
                n.count - 1,
              )));
  } else g = l(`#SteamNotifications_Wishlist_Generic`);
  return c
    ? (0, R.jsx)(W, {
        ...e,
        logo: m,
        icon: e.icon,
        title: l(`#SteamNotifications_Wishlist`),
        body: g,
      })
    : (0, R.jsx)(Y, {
        children: (0, R.jsxs)(z, {
          logo: m,
          bLoading: h,
          ...e,
          children: [
            (0, R.jsx)(B, {
              icon: i,
              title: l(`#SteamNotifications_Wishlist`),
              timestamp: a,
              location: r,
              fnRenderTimestamp: o,
            }),
            (0, R.jsx)(V, { multiline: !_, children: g }),
            !!_ && (0, R.jsx)(H, { children: _ }),
            s ? (0, R.jsx)(J, { onHide: s }) : null,
          ],
        }),
      });
}
function q(e, t, n = !1) {
  let [r, i] = F.useState(!1),
    a = () => i(!0);
  if (!e || r)
    return (0, R.jsx)(k, { style: { position: `relative` }, children: t });
  let o = oe(e, `community_icon`);
  return n
    ? (0, R.jsx)(k, {
        style: { position: `relative` },
        children: (0, R.jsx)(`img`, { src: o, className: K, onError: a }),
      })
    : (0, R.jsxs)(k, {
        style: { position: `relative` },
        children: [
          (0, R.jsx)(`img`, { className: b(Wt), src: o, onError: a }),
          (0, R.jsx)(`img`, {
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
  return (0, R.jsx)(`div`, {
    className: Kt,
    onClick: (t) => {
      (e.onHide(), t.stopPropagation(), t.preventDefault());
    },
    onMouseDown: (e) => {
      (e.stopPropagation(), e.preventDefault());
    },
    children: (0, R.jsx)(_, {}),
  });
}
function Y(e) {
  return (0, R.jsx)(`div`, { className: qt, children: e.children });
}
var X = null,
  Z = !1;
function on() {
  return ((X ||= new a({ BIsFriend: i() })), X);
}
function sn() {
  let e = w(),
    t = T(),
    n = r(() => on().m_bInitialized);
  return (
    !n && !Z && ((Z = !0), X.Init(N.accountid, e, t).finally(() => (Z = !1))),
    [n, X]
  );
}
function cn(e) {
  let t = null;
  return (xe(e) ? (t = pn) : Ae(e) ? (t = un) : Cn[e] && (t = Cn[e]), t);
}
function ln(e) {
  let { rollup: t, uimode: n, location: r } = e,
    i = cn(t.type);
  return i
    ? (0, R.jsx)(re, {
        controller: `notification`,
        method: pe(n),
        submethod: p(r),
        children: (0, R.jsx)(i, { ...e }),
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
    o = et(t.item.notification_type, t.item.body_data),
    s = Ie(t.type).replace(`k_ESteamNotificationType_`, ``)?.toLowerCase(),
    c = ge(o?.link ?? `#`, s);
  return (0, R.jsx)(`a`, {
    href: o?.link ? c : `#`,
    onMouseDown: (e) => n(() => {}, t.item, e),
    children: (0, R.jsx)(Yt, {
      icon: Jt(t.type),
      onActivate: () =>
        n(() => {
          o?.link && c && window.location.assign(c);
        }, t.item),
      fallbackLogo: (0, R.jsx)(O, {}),
      location: r,
      eUIMode: i,
      data: o,
      timestamp: t.timestamp,
      nUnread: t.rgunread.length,
      bNewIndicator: P(t.item),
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
    o = `${h.COMMUNITY_BASE_URL}my/gamenotifications/`,
    s = () => n(() => window.location.assign(o), t.item),
    c = (e) => n(() => {}, t.item, e),
    l = I(t);
  return (0, R.jsx)(`a`, {
    href: o,
    onMouseDown: c,
    children: (0, R.jsx)(tn, {
      icon: (0, R.jsx)(O, {}),
      fallbackLogo: (0, R.jsx)(fe, {}),
      onActivate: s,
      location: r,
      eUIMode: i,
      data: l,
      timestamp: t.timestamp,
      nUnread: t.rgunread.length,
      bNewIndicator: P(t.item),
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
      uimode: u,
      onHide: d,
    } = e,
    { data: f } = o(t),
    p = (e) => s(() => {}, a.item, e),
    m = () => s(() => window.location.assign(n), a.item);
  if (!i) return null;
  let h = !f,
    g = l(r, f?.m_strPlayerName ?? ``),
    _ = l(i, f?.m_strPlayerName ?? ``);
  return (0, R.jsx)(`a`, {
    href: n,
    onMouseDown: p,
    children: (0, R.jsx)(nn, {
      title: g,
      body: _,
      bDataLoading: h,
      logoUrl: f?.avatar_url_medium,
      icon: (0, R.jsx)(O, {}),
      onActivate: m,
      location: c,
      eUIMode: u,
      timestamp: a.timestamp,
      nUnread: a.rgunread.length,
      bNewIndicator: P(a.item),
      onHide: d,
    }),
  });
}
function pn(e) {
  let t = tt(e.rollup.type, e.rollup.item.body_data);
  if (!t) return null;
  let { strTitleLoc: n, strBodyLoc: r, strUrl: i, steamid: a } = t;
  return !a || !n || !r
    ? null
    : (0, R.jsx)(fn, {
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
    s = d(),
    l = I(t),
    u = `${h.COMMUNITY_BASE_URL}profiles/${s}/tradeoffers`,
    f = () => n(() => window.location.assign(u), t.item),
    p = (e) => n(() => {}, t.item, e),
    m = ne.InitFromAccountID(l, h.EUNIVERSE),
    { data: g } = o(m.GetAccountID());
  return (0, R.jsx)(`a`, {
    href: u,
    onMouseDown: p,
    children: (0, R.jsx)(Xt, {
      logo: (0, R.jsx)(O, {}),
      icon: (0, R.jsx)(c, {}),
      onActivate: f,
      location: r,
      eUIMode: i,
      timestamp: t.timestamp,
      nUnread: t.rgunread.length,
      displayName: g?.m_strPlayerName,
      bNewIndicator: P(t.item),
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
    o = `${h.COMMUNITY_BASE_URL}my/tradehistory`;
  return (0, R.jsx)(`a`, {
    href: o,
    onMouseDown: (e) => n(() => {}, t.item, e),
    children: (0, R.jsx)(Zt, {
      logo: (0, R.jsx)(O, {}),
      icon: (0, R.jsx)(c, {}),
      onActivate: () => n(() => window.location.assign(o), t.item),
      location: r,
      eUIMode: i,
      timestamp: t.timestamp,
      nUnread: t.rgunread.length,
      bNewIndicator: P(t.item),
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
    s = d(),
    c = `${h.COMMUNITY_BASE_URL}profiles/${s}/inventory/#pending_gifts`,
    l = () => n(() => window.location.assign(c), t.item),
    u = (e) => n(() => {}, t.item, e),
    f = I(t),
    p = ne.InitFromAccountID(f, h.EUNIVERSE),
    { data: m } = o(p.GetAccountID());
  return (0, R.jsx)(`a`, {
    href: c,
    onMouseDown: u,
    children: (0, R.jsx)(Qt, {
      logo: (0, R.jsx)(O, {}),
      icon: (0, R.jsx)(ae, {}),
      onActivate: l,
      location: r,
      eUIMode: i,
      timestamp: t.timestamp,
      nUnread: t.rgunread.length,
      senderName: m?.m_strPlayerName,
      bNewIndicator: P(t.item),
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
    s = I(t),
    { data: c } = o(s.responder_steamid),
    u =
      s.package_id > 0
        ? { packageid: s.package_id }
        : { bundleid: s.bundle_id },
    { data: d } = de(u),
    f = d ? `app/${d.appid}` : ``,
    p = `${h.STORE_BASE_URL}${f}`,
    m = () => n(() => window.location.assign(p), t.item),
    g = (e) => n(() => {}, t.item, e),
    _ = !c || !d,
    v = l(`#SteamNotifications_RequestedGameAddedTitle`),
    y = d ? l(`#SteamNotifications_RequestedGameAddedBody`, d.name ?? ``) : ``;
  return (0, R.jsx)(`a`, {
    href: p,
    onMouseDown: g,
    children: (0, R.jsx)(nn, {
      title: v,
      body: y,
      bDataLoading: _,
      logoUrl: c?.avatar_url_medium,
      icon: (0, R.jsx)(O, {}),
      onActivate: m,
      location: r,
      eUIMode: i,
      timestamp: t.timestamp,
      nUnread: t.rgunread.length,
      bNewIndicator: P(t.item),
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
    o = d(),
    s = w(),
    c = Fe(t.item, o, s),
    l = I(t),
    { data: u } = M(l?.appid ? { appid: l.appid } : void 0),
    f = `${h.COMMUNITY_BASE_URL}profiles/${o}/inventory`;
  return (0, R.jsx)(`a`, {
    href: f,
    onMouseDown: (e) => n(() => {}, t.item, e),
    children: (0, R.jsx)(en, {
      appName: u?.name,
      icon: (0, R.jsx)(se, {}),
      fallbackLogo: (0, R.jsx)(O, {}),
      onActivate: () => n(() => window.location.assign(f), t.item),
      location: r,
      eUIMode: i,
      data: l,
      timestamp: t.timestamp,
      nUnread: t.rgunread.length,
      itemState: c,
      bNewIndicator: P(t.item),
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
    s = d(),
    c = `${h.COMMUNITY_BASE_URL}profiles/${s}/friends/pending`,
    l = () => n(() => window.location.assign(c), t.item),
    u = (e) => n(() => {}, t.item, e),
    f = I(t),
    { data: p } = o(f.requestorID);
  return (0, R.jsx)(`a`, {
    href: c,
    onMouseDown: u,
    children: (0, R.jsx)($t, {
      fallbackLogo: (0, R.jsx)(ce, {}),
      icon: (0, R.jsx)(ie, {}),
      onActivate: l,
      location: r,
      eUIMode: i,
      data: f,
      timestamp: t.timestamp,
      nUnread: t.rgunread.length,
      requestorAvatarURL: p?.avatar_url_medium,
      requestorName: p?.m_strPlayerName,
      bNewIndicator: P(t.item),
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
    s = I(t),
    c = d(),
    l = h.COMMUNITY_BASE_URL + t.url,
    u = () => n(() => window.location.assign(l), t.item),
    f = (e) => {
      n(() => {}, t.item, e);
    },
    p = ke(s) ? s?.account_steam_id?.GetAccountID() : null,
    { data: m } = o(p),
    g = Pe(s) ? s?.owner_steam_id?.GetAccountID() : null,
    { data: _ } = o(g),
    v = s.json_data?.app_id ? { appid: s.json_data?.app_id } : void 0,
    { data: b } = M(v),
    [x, ee] = sn(),
    S = x ? ee.FilterText(s.account_steam_id.GetAccountID(), s.title) : ``,
    C = x ? ee.FilterText(s.account_steam_id.GetAccountID(), s.comment) : ``;
  return (0, R.jsx)(`a`, {
    href: l,
    onMouseDown: f,
    children: (0, R.jsx)(rn, {
      fallbackLogo: (0, R.jsx)(O, {}),
      icon: (0, R.jsx)(y, {}),
      onActivate: u,
      location: r,
      currentUserSteamID: c,
      eUIMode: i,
      data: s,
      timestamp: t.timestamp,
      nUnread: t.rgunread.length,
      postedByAvatarURL: m?.avatar_url_medium,
      postedByDisplayName: m?.m_strPlayerName,
      ownerDisplayName: _?.m_strPlayerName,
      bNewIndicator: P(t.item),
      appName: b?.name,
      onHide: a,
      commentTitle: S,
      commentBody: C,
      bLoading: !x,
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
    o = I(t),
    { data: s } = M({ appid: o.appid }),
    [c, l] = (0, F.useState)(``),
    u = d();
  return (
    (0, F.useEffect)(() => {
      if (o.count > 1 && o.appids?.length)
        return l(
          h.STORE_BASE_URL +
            `wishlist/profiles/${u}/?wng=${o.appids.toString()}#sort=discount`,
        );
      if (s) return l(h.STORE_BASE_URL + s.store_url_path);
      let e = o.appid ? `?appid=${o.appid}` : ``;
      l(h.STORE_BASE_URL + `wishlist/profiles/${u}/${e}#sort=discount`);
    }, [o, s, u]),
    (0, R.jsx)(`a`, {
      href: c,
      onMouseDown: (e) => n(() => {}, t.item, e),
      children: (0, R.jsx)(an, {
        fallbackLogo: (0, R.jsx)(O, {}),
        icon: (0, R.jsx)(x, {}),
        onActivate: () => n(() => window.location.assign(c), t.item),
        location: r,
        data: o,
        timestamp: t.timestamp,
        nUnread: t.rgunread.length,
        eUIMode: i,
        bNewIndicator: P(t.item),
        onHide: a,
      }),
    })
  );
}
function Sn(e) {
  let { url: t, count: n, icon: r, strBody: i, eFeature: a } = e,
    o = g(a);
  return !n || o
    ? null
    : (0, R.jsx)(`a`, {
        href: t,
        className: nt,
        children: (0, R.jsx)(kt, {
          icon: (0, R.jsx)(r, {}),
          count: n,
          onActivate: () => window.location.assign(t),
          strBody: i,
          eUIMode: 3,
          visible: !0,
        }),
      });
}
var Cn = { 3: bn, 8: xn, 5: yn, 4: vn, 2: gn, 9: mn, 12: dn, 22: _n, 29: hn },
  Q = new Ce(),
  wn = S(function (e) {
    let { bResponsiveHeader: t, notifications: n } = e;
    F.useEffect(() => {
      n && !Q.m_bLoaded && Q.ProcessNewNotificationPayload(n);
    }, [n]);
    let r = w();
    (0, F.useEffect)(() => {
      (Q.setTransport(r), (window.RefreshSteamNotifications = () => Fn(r)));
    }, [r]);
    let i = $();
    return t
      ? (0, R.jsxs)(R.Fragment, {
          children: [(0, R.jsx)(Nn, {}), (0, R.jsx)(kn, {})],
        })
      : (0, R.jsx)(En, { nTotalUnviewed: i.nUnviewed });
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
    t = d(),
    { data: n } = v(t),
    r = le(),
    i = n?.settings;
  return e.notifications.filter((e) => !De(e.type, i, r) && !Se(e.item));
}
function En(e) {
  let { nTotalUnviewed: t } = e,
    n = F.useRef(null),
    r = Tn(),
    [i, a] = F.useState(Ye);
  F.useEffect(() => {
    n.current ||
      ((n.current = D(
        (0, R.jsx)(Dn, { popupRef: n }),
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
    s = F.useCallback(
      (e) => {
        !e && n.current?.visible && n.current.Hide();
      },
      [n],
    );
  return (0, R.jsx)(ee, {
    trigger: `repeated`,
    onVisibilityChange: s,
    children: (0, R.jsx)(`button`, {
      onClick: o,
      id: `green_envelope_menu_root`,
      className: b(Ge, t ? Je : qe, i),
      children: (0, R.jsx)(m, {
        className: Ke,
        "aria-label": l(`#NotificationsMenu_Title`),
      }),
    }),
  });
}
var Dn = (e) => {
    let { popupRef: t } = e,
      n = F.useRef(null),
      [r, i] = F.useState(!1);
    F.useEffect(() => {
      i(n.current != null && n.current?.scrollHeight > n.current?.clientHeight);
    }, [n.current?.scrollHeight, r]);
    let a = r ? void 0 : Be;
    return (0, R.jsxs)(`div`, {
      className: Le,
      onClick: () => t?.current?.Hide(),
      children: [
        (0, R.jsx)(On, {}),
        (0, R.jsxs)(`div`, {
          className: b(ze, a),
          ref: n,
          children: [
            (0, R.jsx)(Nn, {}),
            (0, R.jsx)(jn, {}),
            (0, R.jsx)(Pn, {}),
          ],
        }),
      ],
    });
  },
  On = () => {
    let e = `${h.COMMUNITY_BASE_URL}profiles/${N.steamid}/notifications`;
    return (0, R.jsxs)(`div`, {
      className: b(Ve),
      children: [
        (0, R.jsx)(`div`, {
          className: Ue,
          children: l(`#NotificationsMenu_Title`),
        }),
        (0, R.jsx)(`a`, {
          href: e,
          children: (0, R.jsx)(`div`, {
            className: We,
            children: l(`#NotificationsMenu_ViewAll`),
          }),
        }),
      ],
    });
  },
  kn = () => {
    let e = `${h.COMMUNITY_BASE_URL}profiles/${N.steamid}/notifications`;
    return (0, R.jsx)(`div`, {
      className: b(Ve, He),
      children: (0, R.jsx)(`a`, {
        href: e,
        children: (0, R.jsx)(`div`, {
          className: We,
          children: l(`#NotificationsMenu_ViewAll`),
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
    : (0, R.jsx)(`div`, {
        className: Re,
        children: e.map((e, t) =>
          (0, R.jsx)(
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
      `${h.COMMUNITY_BASE_URL}profiles/${N.steamid}/inventory/#pending_gifts`,
    countItem: `pending_gifts`,
    icon: ae,
    fnLocalizeBody: (e) => s(`#Notification_NewGiftsPinned_Body`, e),
    feature: 1,
  },
  {
    fnUrl: () => `${h.COMMUNITY_BASE_URL}profiles/${N.steamid}/home/invites`,
    countItem: `pending_invites`,
    icon: ie,
    fnLocalizeBody: (e) => s(`#Notification_FriendInvitePinned_Body`, e),
    feature: 4,
  },
  {
    fnUrl: () =>
      `${h.COMMUNITY_BASE_URL}profiles/${N.steamid}/notifications#comments`,
    countItem: `comments`,
    icon: y,
    fnLocalizeBody: (e) => s(`#Notification_NewCommentPinned_Body`, e),
    feature: 2,
  },
  {
    fnUrl: () => `${h.COMMUNITY_BASE_URL}profiles/${N.steamid}/inventory`,
    countItem: `inventory_items`,
    icon: se,
    fnLocalizeBody: (e) => s(`#Notification_NewItemAnnouncementPinned_Body`, e),
    feature: 3,
  },
  {
    fnUrl: () => `${h.COMMUNITY_BASE_URL}profiles/${N.steamid}/tradeoffers`,
    countItem: `trade_offers`,
    icon: c,
    fnLocalizeBody: (e) => s(`#Notification_NewTradeOffersPinned_Body`, e),
    feature: 6,
  },
  {
    fnUrl: () =>
      `${h.COMMUNITY_BASE_URL}profiles/${N.steamid}/gamenotifications`,
    countItem: `async_game_updates`,
    icon: fe,
    fnLocalizeBody: (e) => s(`#Notification_NewAsyncGamePinned_Body`, e),
  },
  {
    fnUrl: () => `${h.COMMUNITY_BASE_URL}my/moderatormessages`,
    countItem: `moderator_messages`,
    icon: f,
    fnLocalizeBody: (e) => s(`#Notification_NewModeratorMessagePinned_Body`, e),
    feature: 2,
  },
  {
    fnUrl: () => `${h.HELP_BASE_URL}wizard/HelpRequests`,
    countItem: `help_request_replies`,
    icon: _e,
    fnLocalizeBody: (e) =>
      s(`#Notification_NewHelpRequestRepliesPinned_Body`, e),
  },
  {
    fnUrl: () =>
      `${h.STORE_BASE_URL}account/familymanagement/join?ft=${N.steamid}`,
    countItem: `family_invites`,
    icon: O,
    fnLocalizeBody: (e) => s(`#Notification_FamilyInvitePinned_Body`, e),
  },
];
function Nn() {
  let e = $();
  return (0, R.jsx)(R.Fragment, {
    children: Mn.map((t) =>
      (0, R.jsx)(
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
  return (0, R.jsxs)(`div`, {
    className: Xe,
    children: [
      (0, R.jsx)(`div`, {
        className: Ze,
        children: l(`#NotificationsList_EmptyTitle_New`),
      }),
      (0, R.jsx)(`div`, {
        className: Qe,
        children: l(`#NotificationsList_EmptyBody`),
      }),
    ],
  });
}
async function Fn(e) {
  let t = null;
  try {
    t = await je(e, N.steamid, te(h.LANGUAGE), void 0, !1, !1);
  } catch {}
  t && Q.ProcessNewNotificationPayload(t);
}
export { wn as GreenEnvelope, wn as default, $ as useSteamNotifications };
