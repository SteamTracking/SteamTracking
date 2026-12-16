/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  At as e,
  W as t,
  cn as n,
  rt as r,
  tn as i,
  vt as a,
} from "./chunk~de7f2df91c.js";
import { On as o, gn as s, kn as c } from "./chunk~1fa4b8f2ff.js";
import { r as l, t as u } from "./chunk~f23141dfba.js";
import { o as d } from "./chunk~c0bc1e08f9.js";
import { a as f, lt as p, o as m, s as h } from "./chunk~31ad425656.js";
import { i as g } from "./chunk~bd90a5fce7.js";
import { r as _, t as v } from "./chunk~9a06851bec.js";
var y = n(e());
function b(e, t = ``, n = null) {
  return T.InstrumentLink(e, t, n);
}
function x(e, n, r) {
  let i = _();
  return y.useMemo(() => {
    let a = f(e).toLowerCase(),
      o = f(t.COMMUNITY_BASE_URL).toLowerCase(),
      s = f(t.STORE_BASE_URL).toLowerCase();
    return a === o || a === s ? v(i, e, n, r) : e;
  }, [i, e, n, r]);
}
function S(e, t, n = null) {
  let r = w(t, n),
    i = t ? u.GetCuratorClanIDParam(t) : null;
  return u.AddNavParamToURL(e, r, i);
}
function C(e, t, n, r = null) {
  let i = S(e, t, r);
  if (n && Object.keys(n).length > 0)
    try {
      let e = new URL(l(i)),
        t = new URLSearchParams(e.search);
      return (
        Object.entries(n).forEach(([e, n]) => {
          t.set(e, encodeURIComponent(n ?? ``));
        }),
        e.origin + e.pathname + `?` + t.toString() + e.hash
      );
    } catch {}
  return i;
}
function w(e, t = null) {
  return e?.domain ? T.GetLinkParam(e, t) : r.SNR;
}
var T = class e {
    static sm_strDomain;
    static sm_strController;
    static sm_strMethod;
    static sm_strSubmethod;
    static sm_strComputedLinkPrefix;
    static SetNavEventParams(t, n, r = null, i = null) {
      ((e.sm_strDomain = t),
        (e.sm_strController = n),
        (e.sm_strMethod = r),
        (e.sm_strSubmethod = i),
        (e.sm_strComputedLinkPrefix = null));
    }
    static GetDefaultParams() {
      let t = { domain: e.sm_strDomain, controller: e.sm_strController };
      return (
        e.sm_strMethod && (t.method = e.sm_strMethod),
        e.sm_strSubmethod && (t.submethod = e.sm_strSubmethod),
        t
      );
    }
    static InstrumentLink(t, n, r = null) {
      let i = e.GetLinkParam(n, r),
        a = typeof n == `string` ? null : u.GetCuratorClanIDParam(n);
      return u.AddNavParamToURL(t, i, a);
    }
    static GetLinkParam(t, n = null) {
      let r;
      if (typeof t != `string`) {
        if (t.domain) return u.GetSNRLinkParam(t, n);
        r = t.feature || ``;
      }
      let i;
      if (!e.sm_strComputedLinkPrefix && !e.ComputeStaticLinkPrefix())
        return null;
      i = e.sm_strComputedLinkPrefix;
      let a = u.EncodeEventComponent(r);
      return (a && ((i += `_` + a), n && (i += `_` + n)), i);
    }
    static ComputeStaticLinkPrefix() {
      return e.sm_strDomain
        ? ((e.sm_strComputedLinkPrefix = u.ComputeLinkPrefix(
            e.sm_strDomain,
            e.sm_strController,
            e.sm_strMethod,
            e.sm_strSubmethod,
          )),
          !0)
        : (i(
            !1,
            `CStoreNavEvents::SetNavEventParams was not called before calling InstrumentLink!`,
          ),
          !1);
    }
  },
  E = a();
function D(e) {
  let t = e?.jsondata?.read_more_link;
  if (!t) return;
  let n = f(t).toLocaleLowerCase();
  return n ? [n] : void 0;
}
function O(e, t) {
  return o(e, D(t));
}
function k(e, n) {
  if (!e) return ``;
  if (!o(e)) return h(e);
  let r = O(e, n) ? c(e) : e;
  return (t.IN_CLIENT ? `steam://openurl_external/` : ``) + r;
}
function A(e, t, n) {
  let r = e.toLowerCase().startsWith(`http`) ? e : `http://` + e;
  return (0, E.jsx)(j, { url: r, event: t, children: n || e });
}
var j = (e) => {
    let { url: t, event: n, className: r, style: i } = e,
      a = x(t);
    a = k(a, n);
    let c = o(a) ? `noopener nofollow` : void 0,
      l =
        typeof e.children == `string` &&
        e.children.length > 0 &&
        t &&
        !t.startsWith(`steam://`)
          ? m(t)
          : void 0;
    return (0, E.jsx)(s, {
      toolTipContent: l,
      direction: `top`,
      children: (0, E.jsx)(g, {
        className: r,
        href: a,
        rel: c,
        id: e.id,
        style: i,
        children: e.children,
      }),
    });
  },
  M = {};
((M.arabic = () =>
  p(() => import(`./chunk~2db238c0f4.js`), [], import.meta.url)),
  (M.brazilian = () =>
    p(() => import(`./chunk~3044d234ba.js`), [], import.meta.url)),
  (M.bulgarian = () =>
    p(() => import(`./chunk~01db69dc19.js`), [], import.meta.url)),
  (M.czech = () =>
    p(() => import(`./chunk~f4d9ad7041.js`), [], import.meta.url)),
  (M.danish = () =>
    p(() => import(`./chunk~1eca88ee2f.js`), [], import.meta.url)),
  (M.dutch = () =>
    p(() => import(`./chunk~ceb7dcfb8b.js`), [], import.meta.url)),
  (M.english = () =>
    p(() => import(`./chunk~456d0392b7.js`), [], import.meta.url)),
  (M.finnish = () =>
    p(() => import(`./chunk~01ed01ea05.js`), [], import.meta.url)),
  (M.french = () =>
    p(() => import(`./chunk~3126638495.js`), [], import.meta.url)),
  (M.german = () =>
    p(() => import(`./chunk~d728c5ec5f.js`), [], import.meta.url)),
  (M.greek = () =>
    p(() => import(`./chunk~501aa82e4e.js`), [], import.meta.url)),
  (M.hungarian = () =>
    p(() => import(`./chunk~963ceb2486.js`), [], import.meta.url)),
  (M.indonesian = () =>
    p(() => import(`./chunk~6f8f401629.js`), [], import.meta.url)),
  (M.italian = () =>
    p(() => import(`./chunk~525d1d36ed.js`), [], import.meta.url)),
  (M.japanese = () =>
    p(() => import(`./chunk~4bfc8cee08.js`), [], import.meta.url)),
  (M.koreana = () =>
    p(() => import(`./chunk~17e4249e14.js`), [], import.meta.url)),
  (M.latam = () =>
    p(() => import(`./chunk~c94c5a350a.js`), [], import.meta.url)),
  (M.malay = () =>
    p(() => import(`./chunk~4bdb31b089.js`), [], import.meta.url)),
  (M.norwegian = () =>
    p(() => import(`./chunk~e559c7ccb5.js`), [], import.meta.url)),
  (M.polish = () =>
    p(() => import(`./chunk~41a1e8083b.js`), [], import.meta.url)),
  (M.portuguese = () =>
    p(() => import(`./chunk~888ba42df4.js`), [], import.meta.url)),
  (M.romanian = () =>
    p(() => import(`./chunk~5d85cdff8f.js`), [], import.meta.url)),
  (M.russian = () =>
    p(() => import(`./chunk~1c942615a6.js`), [], import.meta.url)),
  (M.sc_schinese = () =>
    p(() => import(`./chunk~028c81a906.js`), [], import.meta.url)),
  (M.schinese = () =>
    p(() => import(`./chunk~b4f7f522af.js`), [], import.meta.url)),
  (M.spanish = () =>
    p(() => import(`./chunk~fe8f55d5c6.js`), [], import.meta.url)),
  (M.swedish = () =>
    p(() => import(`./chunk~0110674332.js`), [], import.meta.url)),
  (M.tchinese = () =>
    p(() => import(`./chunk~567830f83a.js`), [], import.meta.url)),
  (M.thai = () =>
    p(() => import(`./chunk~297d834957.js`), [], import.meta.url)),
  (M.turkish = () =>
    p(() => import(`./chunk~486ca1332b.js`), [], import.meta.url)),
  (M.ukrainian = () =>
    p(() => import(`./chunk~f6d66a3b64.js`), [], import.meta.url)),
  (M.vietnamese = () =>
    p(() => import(`./chunk~99cbd54bf9.js`), [], import.meta.url)));
async function N(e) {
  if (M[e]) return await M[e]();
}
var P = d(N);
export {
  T as a,
  C as c,
  k as i,
  w as l,
  A as n,
  b as o,
  j as r,
  S as s,
  P as t,
  x as u,
};
