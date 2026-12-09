/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { AS as e, Pu as t, nu as n, vx as r, yu as i } from "./main.js";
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
function s(e, t, r, a, o, s) {
  let l = [],
    u = [],
    f = [],
    h = [];
  if (!e || e.length == 0) return l;
  let g = [
    i.k_RejectSupportedLanguage,
    i.k_RejectAlreadyDisplayed,
    i.k_RejectNoTrailer,
  ];
  for (let s of e) {
    let e = s.id,
      c = i.k_NotRejected;
    switch (s.item_type) {
      case `sub`:
        let i = n.Get().GetPackage(e);
        if (i?.GetIncludedAppIDs()?.length !== 1) {
          c = p(e, t, a, !0);
          break;
        }
        e = i.GetIncludedAppIDs()[0];
      case `app`:
        c = d(e, t, r, a, !0);
        break;
      case `bundle`:
        c = m(e, t, a, !0);
    }
    if (
      (c == i.k_NotRejected
        ? ((s.rejected = i.k_NotRejected), l.push({ ...s, priority: 1 }))
        : g.includes(c)
          ? ((s.rejected = i.k_NotRejected), u.push(s))
          : ((s.rejected = c),
            c == i.k_RejectIgnoredGame ? f.push(s) : h.push(s)),
      l.length > o)
    )
      break;
  }
  return (
    l.length < o &&
      (c(l, u, s, 2),
      l.length < s && t.enforce_minimum && (c(l, f, s, 3), c(l, h, s, 4))),
    l
  );
}
function c(e, t, n, r) {
  for (let i = 0; e.length < n && i < t.length; ++i)
    e.push({ ...t[i], priority: r });
}
function l(e, n) {
  let r = t.Get();
  if (
    n.only_current_platform &&
    r.BHasPlatformPreferenceSet() &&
    !(
      (e.GetPlatforms()?.windows && r.BIsPreferredPlatform(`win`)) ||
      (e.GetPlatforms()?.mac && r.BIsPreferredPlatform(`mac`)) ||
      (e.GetPlatforms()?.steamos_linux && r.BIsPreferredPlatform(`linux`))
    )
  )
    return i.k_RejectWrongPlatform;
  if (!n.prepurchase && e.BIsComingSoon()) return i.k_RejectNoComingSoon;
  let a = e.GetPlatforms();
  return !n.virtual_reality && a && a.vr_support && a.vr_support.vrhmd_only
    ? i.k_RejectNoVR
    : e.GetAllCreatorClanIDs()?.some((e) => r.BIsIgnoringCurator(e))
      ? i.k_RejectCreatorClan
      : i.k_NotRejected;
}
function u(t, n) {
  if (n.localized) {
    let n = e(r.LANGUAGE);
    if (!t.GetAllLanguagesWithSomeSupport()?.includes(n))
      return i.k_RejectSupportedLanguage;
  }
  return i.k_NotRejected;
}
function d(e, r, a, o, s) {
  let c = n.Get().GetApp(e);
  if (!c) return i.k_RejectNotLoaded;
  let d = l(c, r);
  if (d != i.k_NotRejected) return d;
  let f = t.Get();
  if (f.BIsGameIgnored(e)) return i.k_RejectIgnoredGame;
  if (f.BExcludeTagIDs(c.GetTagIDs())) return i.k_RejectIgnoreGameTags;
  if (f.BExcludesContentDescriptor(c.GetContentDescriptorIDs()))
    return i.k_RejectIgnoreContentDescriptors;
  if (!r.early_access && c.BIsEarlyAccess()) return i.k_RejectEarlyAccess;
  let p = c.GetAppType();
  if (!r.software && p == 6) return i.k_RejectSoftware;
  if (r.games_already_in_library && f.BIsGameOwned(e))
    return i.k_RejectInLibrary;
  if (r.games_not_in_library && !f.BIsGameOwned(e))
    return i.k_RejectNotInLibrary;
  if (!r.video && [7, 8, 9].includes(p)) return i.k_RejectVideo;
  if (r.has_discount) {
    let e = c.GetBestPurchaseOption();
    if (!e || !e.discount_pct) return i.k_RejectNoDiscount;
  }
  return a != `adultonly` &&
    r.no_ao_content &&
    (c.HasContentDescriptorID(3) || c.HasContentDescriptorID(4))
    ? i.k_RejectAO
    : p == 1 &&
        r.games_already_in_library &&
        f.BIsGameOwned(c.GetParentAppID() || 0)
      ? i.k_RejectInLibrary
      : s
        ? (p == 1 && o.BHasAppID(c.GetParentAppID() || 0)) || o.BHasAppID(e)
          ? i.k_RejectAlreadyDisplayed
          : r.has_trailer && !c.BHasTrailers(!1)
            ? i.k_RejectNoTrailer
            : u(c, r)
        : i.k_NotRejected;
}
function f(e, n) {
  let r = t.Get(),
    a = !1;
  for (let t of e) {
    if (r.BIsGameIgnored(t)) return i.k_RejectIgnoredGame;
    r.BIsGameOwned(t) && (a = !0);
  }
  return n.games_not_in_library && a
    ? i.k_RejectInLibrary
    : n.games_not_in_library && !a
      ? i.k_RejectNotInLibrary
      : i.k_NotRejected;
}
function p(e, r, a, o) {
  let s = n.Get().GetPackage(e);
  if (!s) return i.k_RejectNotLoaded;
  let c = l(s, r);
  if (c != i.k_NotRejected) return c;
  let d = f(s.GetIncludedAppIDs(), r);
  if (d != i.k_NotRejected) return d;
  let p = t.Get();
  return r.games_already_in_library && p.BOwnsPackage(e)
    ? i.k_RejectInLibrary
    : p.BIsPackageIgnored(e)
      ? i.k_RejectIgnoredGame
      : o
        ? a.BHasPackageID(e)
          ? i.k_RejectAlreadyDisplayed
          : u(s, r)
        : i.k_NotRejected;
}
function m(e, t, r, a) {
  let o = n.Get().GetBundle(e);
  if (!o) return i.k_RejectNotLoaded;
  let s = l(o, t);
  if (s != i.k_NotRejected) return s;
  let c = f(o.GetIncludedAppIDs(), t);
  return c == i.k_NotRejected
    ? a
      ? r.BHasBundleID(e)
        ? i.k_RejectAlreadyDisplayed
        : u(o, t)
      : i.k_NotRejected
    : c;
}
export { s as n, a as r, o as t };
