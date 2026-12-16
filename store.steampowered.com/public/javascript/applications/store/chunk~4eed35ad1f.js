/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import {
  It as t,
  M as n,
  at as r,
  dt as i,
  ot as a,
  ut as o,
} from "./chunk~01cfc309bf.js";
import { M as s } from "./chunk~f57d770d64.js";
import {
  Bd as c,
  Dx as l,
  Lx as u,
  Ou as d,
  Sx as f,
  Tx as p,
  Vy as m,
  Yd as ee,
  _n as h,
  eo as g,
  eu as _,
  fi as v,
  in as te,
  ly as y,
  tl as b,
  vy as x,
  wu as S,
  yt as C,
  zd as w,
  zx as T,
} from "./main.js";
var E = e(t(), 1);
function D(e) {
  let { data: t } = y(e);
  return (0, E.useMemo)(
    () => (t ? (t.item_type == 0 ? [t.appid] : t.included_appids || []) : []),
    [t],
  );
}
function ne(e) {
  if (!e?.length) return [];
  let t = e.map((e) => e.creator_clan_account_id).filter((e) => !!e);
  return Array.from(new Set(t));
}
function re(e) {
  let { data: t } = y({ appid: e });
  return t?.appid || e;
}
function ie(e) {
  let { data: t } = y(e);
  return (0, E.useMemo)(() => {
    if (t && t.related_items && t.related_items.parent_appid)
      return { appid: t.related_items.parent_appid };
  }, [t]);
}
function ae(e) {
  return (0, E.useMemo)(() => (e ? { appid: e } : void 0), [e]);
}
function oe(e) {
  return (0, E.useMemo)(() => (e ? { packageid: e } : void 0), [e]);
}
async function O(e, t) {
  let n = w(u.STORE_BASE_URL, t, T.country_code);
  return (await (await fetch(n)).json()).rgOwnedApps || [];
}
async function se(e, t, n) {
  return (await O(e, t)).includes(n);
}
function k() {
  let e = m(),
    t = p.accountid;
  return a(A(e, t));
}
function A(e, t) {
  return {
    queryKey: P(t),
    queryFn: async () => {
      if (!t) return new Set();
      let n = await O(e, t);
      return new Set(n);
    },
    staleTime: 6e5,
  };
}
function j(e, t, n) {
  return {
    queryKey: [`AccountOwnsApp`, t, n],
    queryFn: async () => (t ? await se(e, t, n) : !1),
    staleTime: 6e5,
  };
}
function M(e) {
  let t = m(),
    n = p.accountid,
    { data: r } = a(j(t, n, e));
  return r === void 0 ? void 0 : r;
}
function N(e) {
  let t = o(),
    n = p.accountid;
  return E.useCallback(
    (r) => {
      t.setQueryData(P(n), (t) =>
        t ? new Set([...t.values(), ...r]) : e ? new Set(r) : void 0,
      );
    },
    [t, n, e],
  );
}
function P(e) {
  return [`AccountOwnedApps`, e ?? 0];
}
function F(e) {
  let { data: t } = y(e && `appid` in e ? void 0 : e),
    { data: n } = k(),
    r;
  return (
    e && `appid` in e ? (r = [e.appid]) : t && (r = t.included_appids),
    r === void 0 || n === void 0 || r.length == 0
      ? { bIsOwned: void 0, unAppID: void 0 }
      : { bIsOwned: !r.some((e) => !n.has(e)), unAppID: r[0] }
  );
}
var I = e(n(), 1),
  L = `GL0tHV4bOk8-`,
  R = `LPcYz6LIoNo-`,
  z = `IPcip0GPG-I-`,
  B = `GCeo-xmfx1A-`,
  V = i(),
  H = 6,
  U = 1e3,
  W = (function (e) {
    return (
      (e[(e.k_ETrailerGrowAmount_None = 0)] = `k_ETrailerGrowAmount_None`),
      (e[(e.k_ETrailerGrowAmount_Implicit = 1)] =
        `k_ETrailerGrowAmount_Implicit`),
      (e[(e.k_ETrailerGrowAmount_Medium = 2)] = `k_ETrailerGrowAmount_Medium`),
      e
    );
  })({});
function G(e) {
  let { id: t, active: n, bIsHoverMode: r, eGrowOnActivate: i } = e,
    { data: a } = y(t),
    o = E.useRef(0),
    s = E.useRef(null);
  E.useLayoutEffect(() => {
    n && s.current && (s.current.currentTime = o.current);
  }, [n]);
  let c = (e) => {
      o.current = e.currentTarget.currentTime;
    },
    l = ee(t),
    u = n && !l ? t : void 0,
    p = d(u),
    m = d(u, !0);
  if ((r && f.IN_MOBILE) || !n || !a || !a.visible) return null;
  if (l) return (0, V.jsx)(q, { id: t });
  if (!p) return null;
  let h = p.filter(K);
  if (h.length === 0)
    return m?.some(K)
      ? (0, V.jsx)(q, { id: t })
      : a && a.related_items?.parent_appid && (a.type == 1 || a.type == 12)
        ? (0, V.jsx)(G, { ...e, id: { appid: a.related_items.parent_appid } })
        : null;
  let g;
  switch (i) {
    case 1:
      g = R;
      break;
    case 2:
      g = z;
  }
  let _ = h[0];
  return (0, V.jsx)(`video`, {
    className: (0, I.default)(L, g),
    loop: !0,
    muted: !0,
    controls: !1,
    autoPlay: !0,
    ref: s,
    playsInline: !0,
    onTimeUpdate: c,
    children: (0, V.jsx)(J, { trailer: _ }),
  });
}
function K(e) {
  return !!e.microtrailer && e.microtrailer.length > 0;
}
function q(e) {
  let { id: t } = e,
    { data: n } = x(t),
    [r, i] = E.useState(0),
    a = E.useMemo(
      () =>
        [...(n?.all_ages_screenshots || [])]
          .sort((e, t) => e.ordinal - t.ordinal)
          .slice(0, H),
      [n],
    );
  return (
    _(() => {
      a.length > 0 && i((e) => (e + 1) % a.length);
    }, U),
    a.length == 0
      ? null
      : (0, V.jsx)(`div`, {
          className: L,
          children: a.map((e, t) =>
            (0, V.jsx)(
              `img`,
              {
                className: (0, I.default)(B, t == r && `_8Ek7qtVBxvk-`),
                src: b(e, `600x338`),
                alt: ``,
              },
              e.filename,
            ),
          ),
        })
  );
}
function J(e) {
  let { trailer: t } = e;
  return !t || !t.microtrailer
    ? null
    : (0, V.jsx)(V.Fragment, {
        children: t.microtrailer?.map((e) =>
          f.IN_CLIENT && e.type == `video/mp4`
            ? null
            : (0, V.jsx)(
                `source`,
                { src: S(t, e.filename || ``), type: e.type },
                e.filename,
              ),
        ),
      });
}
function ce(e, t, n) {
  let i = h(),
    a = T.accountid;
  return r({
    mutationKey: [`useUpdateWishlist`, e, a, t],
    mutationFn: async () => {
      if (e == null) return;
      let r =
          u.STORE_BASE_URL +
          `api/` +
          (t ? `addtowishlist` : `removefromwishlist`),
        i = new FormData();
      (i.append(`appid`, `` + e),
        i.append(`sessionid`, l()),
        n && i.append(`snr`, n));
      let a = await fetch(r, {
        method: `POST`,
        body: i,
        credentials: `include`,
      });
      if (!a.ok)
        throw Error(
          `Wishlist ${t ? `add` : `remove`} of appid ${e} failed (${a.status})`,
        );
    },
    onMutate: () => {
      e != null && i(t ? [e] : void 0, t ? void 0 : [e]);
    },
    onError: () => {
      e != null && i(t ? void 0 : [e], t ? [e] : void 0);
    },
    onSuccess: () => {
      c();
    },
  });
}
function le(e) {
  return e == 2 ? `bundle` : e == 1 ? `sub` : `app`;
}
function ue(e, t) {
  let n = t || +!!e;
  return [!!n, n];
}
var de = (e) => {
    let { appid: t } = e,
      n = (0, V.jsx)(`div`, {
        className: `ImpressionTrackedElement`,
        children: e.children,
      });
    return t ? (0, V.jsx)(te, { appID: t, children: n }) : n;
  },
  Y = E.createContext(!1),
  fe = `100% 0px 100% 0px`,
  pe = `SaleSection_`,
  me = (0, E.createContext)(!1);
function X() {
  return window.innerWidth ?? 1920;
}
function Z() {
  return X() >= 940;
}
function Q() {
  g();
  let [e, t] = (0, E.useState)(() => X());
  return (
    (0, E.useEffect)(() => {
      let e = () => {
        t(X());
      };
      return (
        e(),
        window.addEventListener(`resize`, e),
        () => window.removeEventListener(`resize`, e)
      );
    }, []),
    e
  );
}
function he(e = 940) {
  return Q() >= e;
}
function ge(e) {
  let t = Q(),
    n = t >= ((0, E.useContext)(Y) ? 911 : 940),
    r = s(e);
  return n
    ? { nMaxCapsulesPerRow: r.nMaxItemsPerRow, bScreenIsWide: n }
    : {
        nMaxCapsulesPerRow: Math.min(
          Math.max(Math.floor(t / r.nItemMinimumWidth), 1),
          r.nMaxItemsPerRow,
        ),
        bScreenIsWide: n,
      };
}
function $(e) {
  let t = s(e);
  return Z()
    ? t.nMaxItemsPerRow
    : Math.min(
        Math.max(Math.floor(window.innerWidth / t.nItemMinimumWidth), 1),
        t.nMaxItemsPerRow,
      );
}
var _e = `ewL7epZsubk-`,
  ve = `data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M30.5%2016C30.5%2024.0081%2024.0081%2030.5%2016%2030.5C7.99187%2030.5%201.5%2024.0081%201.5%2016C1.5%207.99187%207.99187%201.5%2016%201.5C24.0081%201.5%2030.5%207.99187%2030.5%2016Z'%20fill='white'/%3e%3cpath%20d='M17.3817%2022.5H14.6183V17.1193L10%209H13.2177L16.0946%2014.4L18.9905%209H22L17.3817%2017.1386V22.5Z'%20fill='%230E141B'/%3e%3c/svg%3e`;
function ye(e, t = `Y`) {
  let [n, r] = E.useState(!1),
    i = E.useCallback((t) => r(t && !!e), [e]),
    a = E.useCallback(
      () => (!e || e.length === 0 ? !1 : ((window.location.href = e), !0)),
      [e],
    );
  return {
    bShowSeeMoreHint: n,
    panelProps:
      t == `X`
        ? { onFocusWithin: i, onSecondaryButton: a }
        : { onFocusWithin: i, onOptionsButton: a },
  };
}
function be(e) {
  let { label: t, shown: n, button: r = `Y` } = e;
  return (0, V.jsxs)(`div`, {
    className: (0, I.default)(_e, n && `lDd-amB-eCU-`),
    children: [
      r == `X`
        ? (0, V.jsx)(v, { button: `X`, "aria-label": `X` })
        : (0, V.jsx)(`img`, { src: ve, alt: `Y` }),
      (0, V.jsx)(`div`, { children: t }),
    ],
  });
}
function xe(e, t, n, i = 0) {
  let a = C(),
    o = T.accountid;
  return r({
    mutationKey: [`useUpdateAppIgnore`, e, o, t],
    mutationFn: async () => {
      if (e == null) return;
      let r = u.STORE_BASE_URL + `recommended/ignorerecommendation`,
        a = new FormData();
      (a.append(`appid`, `` + e),
        a.append(`sessionid`, l()),
        a.append(`remove`, t ? `0` : `1`),
        n && a.append(`snr`, n),
        a.append(`ignore_reason`, `` + i));
      let o = await fetch(r, {
        method: `POST`,
        body: a,
        credentials: `include`,
      });
      if (!o.ok)
        throw Error(
          `Ignore App ${t ? `add` : `remove`} of appid ${e} failed (${o.status})`,
        );
    },
    onMutate: () => {
      e != null && a(t ? [e] : void 0, t ? void 0 : [e]);
    },
    onError: () => {
      e != null && a(t ? void 0 : [e], t ? [e] : void 0);
    },
    onSuccess: () => {
      c();
    },
  });
}
export {
  ae as A,
  F as C,
  ie as D,
  ne as E,
  re as O,
  M as S,
  N as T,
  q as _,
  me as a,
  J as b,
  pe as c,
  Q as d,
  Y as f,
  ce as g,
  le as h,
  Z as i,
  oe as j,
  D as k,
  he as l,
  ue as m,
  be as n,
  $ as o,
  de as p,
  ye as r,
  fe as s,
  xe as t,
  ge as u,
  G as v,
  k as w,
  A as x,
  W as y,
};
