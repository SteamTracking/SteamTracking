/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { Iu as e, Lx as t, YS as n, Zu as r, yu as i } from "./main.js";
var a = {
    include_assets: !0,
    include_release: !0,
    include_platforms: !0,
    include_tag_count: 20,
    include_basic_info: !0,
    include_optin_registration_tags: !0,
    include_trailers: !0,
    include_reviews: !0,
    include_screenshots: !0,
    include_supported_languages: !0,
  },
  o = class {
    m_setAlreadyAdded = new Set();
    Reset() {
      this.m_setAlreadyAdded = new Set();
    }
    BHasAppID(e) {
      return this.m_setAlreadyAdded.has(`a` + e);
    }
    BHasPackageID(e) {
      return this.m_setAlreadyAdded.has(`s` + e);
    }
    BHasBundleID(e) {
      return this.m_setAlreadyAdded.has(`b` + e);
    }
    BHasStoreItemKey(e) {
      return this.m_setAlreadyAdded.has(this.ConvertStoreItemKeyToUniqueKey(e));
    }
    AddStoreItemKey(e) {
      this.m_setAlreadyAdded.add(this.ConvertStoreItemKeyToUniqueKey(e));
    }
    ConvertStoreItemKeyToUniqueKey(e) {
      switch (e.item_type) {
        default:
        case `app`:
          return `a` + e.id;
        case `sub`:
          return `s` + e.id;
        case `bundle`:
          return `b` + e.id;
      }
    }
  };
function s(t, n, r, a, o, s) {
  let l = [],
    u = [],
    f = [],
    h = [];
  if (!t || t.length == 0) return l;
  let g = [
    e.k_RejectSupportedLanguage,
    e.k_RejectAlreadyDisplayed,
    e.k_RejectNoTrailer,
  ];
  for (let s of t) {
    let t = s.id,
      c = e.k_NotRejected;
    switch (s.item_type) {
      case `sub`:
        let e = i.Get().GetPackage(t);
        if (e?.GetIncludedAppIDs()?.length !== 1) {
          c = p(t, n, a, !0);
          break;
        }
        t = e.GetIncludedAppIDs()[0];
      case `app`:
        c = d(t, n, r, a, !0);
        break;
      case `bundle`:
        c = m(t, n, a, !0);
    }
    if (
      (c == e.k_NotRejected
        ? ((s.rejected = e.k_NotRejected), l.push({ ...s, priority: 1 }))
        : g.includes(c)
          ? ((s.rejected = e.k_NotRejected), u.push(s))
          : ((s.rejected = c),
            c == e.k_RejectIgnoredGame ? f.push(s) : h.push(s)),
      l.length > o)
    )
      break;
  }
  return (
    l.length < o &&
      (c(l, u, s, 2),
      l.length < s && n.enforce_minimum && (c(l, f, s, 3), c(l, h, s, 4))),
    l
  );
}
function c(e, t, n, r) {
  for (let i = 0; e.length < n && i < t.length; ++i)
    e.push({ ...t[i], priority: r });
}
function l(t, n) {
  let i = r.Get();
  if (
    n.only_current_platform &&
    i.BHasPlatformPreferenceSet() &&
    !(
      (t.GetPlatforms()?.windows && i.BIsPreferredPlatform(`win`)) ||
      (t.GetPlatforms()?.mac && i.BIsPreferredPlatform(`mac`)) ||
      (t.GetPlatforms()?.steamos_linux && i.BIsPreferredPlatform(`linux`))
    )
  )
    return e.k_RejectWrongPlatform;
  if (!n.prepurchase && t.BIsComingSoon()) return e.k_RejectNoComingSoon;
  let a = t.GetPlatforms();
  return !n.virtual_reality && a && a.vr_support && a.vr_support.vrhmd_only
    ? e.k_RejectNoVR
    : t.GetAllCreatorClanIDs()?.some((e) => i.BIsIgnoringCurator(e))
      ? e.k_RejectCreatorClan
      : e.k_NotRejected;
}
function u(r, i) {
  if (i.localized) {
    let i = n(t.LANGUAGE);
    if (!r.GetAllLanguagesWithSomeSupport()?.includes(i))
      return e.k_RejectSupportedLanguage;
  }
  return e.k_NotRejected;
}
function d(t, n, a, o, s) {
  let c = i.Get().GetApp(t);
  if (!c) return e.k_RejectNotLoaded;
  let d = l(c, n);
  if (d != e.k_NotRejected) return d;
  let f = r.Get();
  if (f.BIsGameIgnored(t)) return e.k_RejectIgnoredGame;
  if (f.BExcludeTagIDs(c.GetTagIDs())) return e.k_RejectIgnoreGameTags;
  if (f.BExcludesContentDescriptor(c.GetContentDescriptorIDs()))
    return e.k_RejectIgnoreContentDescriptors;
  if (!n.early_access && c.BIsEarlyAccess()) return e.k_RejectEarlyAccess;
  let p = c.GetAppType();
  if (!n.software && p == 6) return e.k_RejectSoftware;
  if (n.games_already_in_library && f.BIsGameOwned(t))
    return e.k_RejectInLibrary;
  if (n.games_not_in_library && !f.BIsGameOwned(t))
    return e.k_RejectNotInLibrary;
  if (!n.video && [7, 8, 9].includes(p)) return e.k_RejectVideo;
  if (n.has_discount) {
    let t = c.GetBestPurchaseOption();
    if (!t || !t.discount_pct) return e.k_RejectNoDiscount;
  }
  return a != `adultonly` &&
    n.no_ao_content &&
    (c.HasContentDescriptorID(3) || c.HasContentDescriptorID(4))
    ? e.k_RejectAO
    : p == 1 &&
        n.games_already_in_library &&
        f.BIsGameOwned(c.GetParentAppID() || 0)
      ? e.k_RejectInLibrary
      : s
        ? (p == 1 && o.BHasAppID(c.GetParentAppID() || 0)) || o.BHasAppID(t)
          ? e.k_RejectAlreadyDisplayed
          : n.has_trailer && !c.BHasTrailers(!1)
            ? e.k_RejectNoTrailer
            : u(c, n)
        : e.k_NotRejected;
}
function f(t, n) {
  let i = r.Get(),
    a = !1;
  for (let n of t) {
    if (i.BIsGameIgnored(n)) return e.k_RejectIgnoredGame;
    i.BIsGameOwned(n) && (a = !0);
  }
  return n.games_not_in_library && a
    ? e.k_RejectInLibrary
    : n.games_not_in_library && !a
      ? e.k_RejectNotInLibrary
      : e.k_NotRejected;
}
function p(t, n, a, o) {
  let s = i.Get().GetPackage(t);
  if (!s) return e.k_RejectNotLoaded;
  let c = l(s, n);
  if (c != e.k_NotRejected) return c;
  let d = f(s.GetIncludedAppIDs(), n);
  if (d != e.k_NotRejected) return d;
  let p = r.Get();
  return n.games_already_in_library && p.BOwnsPackage(t)
    ? e.k_RejectInLibrary
    : p.BIsPackageIgnored(t)
      ? e.k_RejectIgnoredGame
      : o
        ? a.BHasPackageID(t)
          ? e.k_RejectAlreadyDisplayed
          : u(s, n)
        : e.k_NotRejected;
}
function m(t, n, r, a) {
  let o = i.Get().GetBundle(t);
  if (!o) return e.k_RejectNotLoaded;
  let s = l(o, n);
  if (s != e.k_NotRejected) return s;
  let c = f(o.GetIncludedAppIDs(), n);
  return c == e.k_NotRejected
    ? a
      ? r.BHasBundleID(t)
        ? e.k_RejectAlreadyDisplayed
        : u(o, n)
      : e.k_NotRejected
    : c;
}
export { s as n, a as r, o as t };
