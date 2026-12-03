/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { At as e, cn as t, it as n, vt as r } from "./chunk~de7f2df91c.js";
import { A as i, x as a } from "./chunk~54f70c90c1.js";
import { t as o } from "./chunk~eefd71512b.js";
var s = t(e()),
  c = r();
function l(e) {
  let t = i(),
    r = (0, s.useMemo)(() => {
      if (t) {
        let e = Math.floor(Date.now() / 1e3) - 345600,
          r = e + 1728e3;
        return t
          .filter(
            (t) =>
              t.start_date > e &&
              t.start_date < r &&
              ((!t.owner_account_id && t.creator_account_id == n.accountid) ||
                t.owner_account_id == n.accountid ||
                (t.artwork_owner_account_id == n.accountid &&
                  !t.artwork_completed_time) ||
                t.operator_account_id == n.accountid ||
                t.watch_list?.includes(n.accountid)),
          )
          .map((e) => e.id);
      }
      return null;
    }, [t]);
  return n.is_support
    ? !r || t.length == 0
      ? (0, c.jsx)(o, { string: `loading`, size: `medium`, position: `center` })
      : r.length == 0
        ? (0, c.jsx)(`div`, {
            children: `You're all good! Nothing of yours needs attention :)`,
          })
        : (0, c.jsx)(`div`, {
            className: void 0,
            children: (0, c.jsx)(a, {
              planIDs: r,
              bExcludeHideButton: !0,
              bHideTypeField: !0,
              bHideDoneByDefault: !0,
            }),
          })
    : null;
}
export { l as default };
