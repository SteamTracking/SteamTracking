/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n, ot as r } from "./chunk~01cfc309bf.js";
import {
  Jx as i,
  Ly as a,
  OS as o,
  Py as s,
  Uu as c,
  Vy as l,
  Wu as u,
  yu as d,
  zy as f,
} from "./main.js";
var p = e(t()),
  m = n(),
  h = p.createContext({}),
  g = () => p.useContext(h);
function _(e) {
  let { defaultOptions: t, children: n } = e,
    r = p.useMemo(() => ({ defaultOptions: t || {} }), [t]);
  return (0, m.jsx)(h.Provider, { value: r, children: n });
}
var v = `StoreQueryStore`;
function y(e, t, n, i) {
  let a = g(),
    s = l();
  a || o(!1, `useStoreQuery called outside of a <StoreQueryRoot>`);
  let c = a.defaultOptions,
    u = p.useMemo(() => {
      let e = [];
      return (
        i?.content_descriptors_excluded
          ? (e = i.content_descriptors_excluded)
          : c?.content_descriptors_excluded &&
            (e = c.content_descriptors_excluded),
        { ...t, filters: { content_descriptors_excluded: e, ...t.filters } }
      );
    }, [t, i, c]),
    d;
  i?.override_country_code === void 0
    ? c?.override_country_code !== void 0 && (d = c.override_country_code)
    : (d = i.override_country_code);
  let f = { staleTime: 36e5 };
  return (
    i?.reactQuery && (f = { ...f, ...i.reactQuery }),
    r({
      queryKey: [v, u, n ?? {}, i ?? {}],
      queryFn: () => b(s, e, u, n ?? {}, d),
      ...f,
    })
  );
}
async function b(e, t, n, r, o) {
  let l = i.Init(a);
  (c(l),
    r && u(l, r),
    o && l.Body().set_override_country_code(o),
    l.Body().set_query(s.fromObject(n)),
    l.Body().set_query_name(t));
  let d = await f.Query(e, l);
  if (d.GetEResult() != 1)
    throw `Error executing StoreQuery "${t}", EResult: ${d.GetEResult()}`;
  return new x(d, r);
}
var x = class {
  m_Items = void 0;
  m_rgItemIDs = void 0;
  m_metadata = void 0;
  constructor(e, t) {
    this.ReadResults(e, t);
  }
  GetItems() {
    return this.m_Items;
  }
  GetItemIDs() {
    return this.m_rgItemIDs;
  }
  GetMetadata() {
    return this.m_metadata;
  }
  ReadResults(e, t) {
    this.m_Items ||=
      (o(
        e.Body().metadata().start() == 0,
        `Empty item list - expected to start at 0`,
      ),
      []);
    let n = e.Body().ids() || [];
    if (
      ((this.m_rgItemIDs = n.map((e) => e.toObject())), e.Body().store_items())
    )
      for (let n of e.Body().store_items()) {
        let e = d.Get().ReadItem(n, t);
        e && this.m_Items.push(e);
      }
    this.m_metadata = e.Body().metadata().toObject();
  }
};
export { y as n, _ as t };
