/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, at as n, ot as r, ut as i } from "./chunk~01cfc309bf.js";
import { r as a } from "./chunk~5214caf193.js";
import { r as o } from "./chunk~9e9562d60b.js";
import { $y as s, Cy as c, Mu as l, Wy as u, ox as d } from "./main.js";
var f = e(t(), 1),
  p = { bCanClaimNewItem: !1, bAlreadyClaimedCurrentItem: !1 };
async function m(e, t) {
  let n = await o.CanClaimItem(e, { language: t });
  if (n.GetEResult() != 1)
    throw Error(`SaleItemRewards.CanClaimItem answered ` + n.GetEResult());
  let r = n.Body().toObject(),
    i = r.reward_item?.defid ? r.reward_item : void 0;
  return {
    bCanClaimNewItem: !!r.can_claim,
    bAlreadyClaimedCurrentItem: !!i,
    appid: i?.appid,
    community_item_type: i?.community_item_type,
    community_item_class: i?.community_item_class,
    rtNextClaimTime: (r.next_claim_time ?? 0) > 0 ? r.next_claim_time : void 0,
  };
}
async function h(e, t) {
  let n = await o.ClaimItem(e, { language: t });
  if (n.GetEResult() == 29) return m(e, t);
  if (n.GetEResult() != 1)
    throw Error(`SaleItemRewards.ClaimItem answered ` + n.GetEResult());
  let r = n.Body().toObject().reward_item;
  return {
    bCanClaimNewItem: !1,
    bAlreadyClaimedCurrentItem: !0,
    appid: r?.appid,
    community_item_type: r?.community_item_type,
    community_item_class: r?.community_item_class,
    rtNextClaimTime:
      (n.Body().next_claim_time() ?? 0) > 0
        ? n.Body().next_claim_time()
        : void 0,
  };
}
async function g(e, t) {
  let n = await a.ActivateProfileModifierItem(e, {
    communityitemid: t.communityitemid,
    appid: t.appid,
    activate: !0,
  });
  if (n.GetEResult() != 1)
    throw Error(`Quest.ActivateProfileModifierItem answered ` + n.GetEResult());
  return n.GetEResult();
}
async function _(e, t, n, r) {
  return (
    await o.GetCurrentDefinition(e, {
      sale_def_type: t,
      language: n,
      include_community_item_def: r,
    })
  )
    .Body()
    .toObject();
}
async function v(e, t, n, r) {
  return (
    await o.GetClaimedSaleRewards(e, {
      sale_def_type: t,
      language: n,
      include_community_item_def: r,
    })
  )
    .Body()
    .toObject();
}
var y;
function b() {
  let e = l();
  return e
    ? e.GetServiceTransport()
    : ((y ||= s(new u(d.WEBAPI_BASE_URL))), y.GetServiceTransport());
}
async function x(e) {
  return m(b(), e);
}
async function S(e) {
  return h(b(), e);
}
async function C(e) {
  return g(b(), e);
}
var w = 3e5,
  T = !1,
  E = null,
  D = { appid: 2243810, community_item_type: 2, community_item_class: 11 };
function O(e) {
  return [`SaleItemCanClaim`, e];
}
function k(e) {
  return {
    queryKey: O(e),
    queryFn: () => x(e),
    enabled: !T,
    staleTime: 1 / 0,
    retry: !1,
  };
}
function A() {
  let e = d.LANGUAGE,
    t = i(),
    { data: n, isLoading: a } = r(k(e)),
    o = n?.rtNextClaimTime;
  return (
    (0, f.useEffect)(() => {
      let n = 0;
      if (o) {
        let r = () => {
          let i = o * 1e3 - Date.now();
          i <= 0
            ? t.invalidateQueries({ queryKey: O(e) })
            : (n = window.setTimeout(r, i > w ? i / 2 : i));
        };
        r();
      }
      return () => window.clearTimeout(n);
    }, [o, e, t]),
    { ...(n ?? p), bLoading: a }
  );
}
function j() {
  let e = i(),
    { mutateAsync: t } = n({
      mutationFn: () => {
        if (E) {
          let e = E;
          return ((E = null), Promise.resolve(e));
        }
        return T
          ? Promise.resolve(e.getQueryData(O(d.LANGUAGE)) ?? p)
          : S(d.LANGUAGE);
      },
      onSuccess: (t) => e.setQueryData(O(d.LANGUAGE), t),
    });
  return { fnClaimItem: (0, f.useCallback)(() => t(), [t]) };
}
function M() {
  return n({ mutationFn: (e) => C(e) });
}
function N() {
  let e = i();
  return {
    fnSetClaimState: (0, f.useCallback)(
      (t) => {
        ((T = !0),
          (E = t.bCanClaimNewItem
            ? {
                bAlreadyClaimedCurrentItem: !0,
                bCanClaimNewItem: !1,
                rtNextClaimTime: Math.floor(Date.now() / 1e3) + 3600,
                ...D,
              }
            : null),
          e.setQueryData(O(d.LANGUAGE), t));
      },
      [e],
    ),
  };
}
function P(e, t, n) {
  return [`SaleRewardsGetDefinition`, e, t, n];
}
function F(e, t, n, r) {
  return {
    queryKey: P(t, n, r),
    queryFn: () => _(e, t, n, r),
    staleTime: 1 / 0,
  };
}
function I(e, t, n) {
  let i = c();
  return r(F(i, e, t, n));
}
function L(e, t, n, r) {
  return [`GetClaimedSaleRewards`, e, t, !!n, r];
}
function R(e, t, n, r, i) {
  return {
    queryKey: L(t, n, r, i),
    queryFn: () => v(e, t, n, r),
    staleTime: 1 / 0,
  };
}
function z(e, t, n, i) {
  let a = c();
  return r(R(a, e, t, n, i));
}
export { A as a, j as i, z as n, N as o, I as r, M as t };
