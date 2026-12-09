import { _ } from "./chunk~f025431ab0.js";
import { _, _ } from "./chunk~01cfc309bf.js";
import { _ } from "./chunk~3135e25ddf.js";
import { _ } from "./chunk~af36c62e9f.js";
import { _ } from "./chunk~eefd71512b.js";
import { _ } from "./chunk~0111fcd096.js";
import { _ } from "./chunk~3720b337f3.js";
import { _ } from "./chunk~379edc388d.js";
import { _ } from "./chunk~fc8a9e4879.js";
import { _, _ } from "./main.js";
import _ from "./chunk~658231aff7.js";
var _ = _(_()),
  _ = _();
function _(_) {
  let { clanAccountID: _, gidEvent: _, bPreview: _ } = _,
    { eventModel: _, bLoading: _ } = _(_, _, !!_),
    _ = _(_.LANGUAGE),
    [_] = _(`livepreview`);
  return (
    _ && (_ = _(_, 36, `creatorhome_fake`, _())),
    _(_),
    _.useEffect(() => {
      if (!_ && !_) {
        let _ = new URL(window.location.href);
        (_.searchParams.set(`v1`, `1`), window.location.replace(_.toString()));
      }
    }, [_, _]),
    _
      ? (0, _.jsx)(_, {
          eventModel: _,
          promotionName: `creatorhome_${_}`,
          language: _,
        })
      : (0, _.jsx)(_, {})
  );
}
function _(_) {
  let _ = _(),
    _ = _(_, _?.jsondata.creator_home_header_image),
    _ = _?.jsondata.creator_home_header_color;
  _.useEffect(() => {
    let _ = document.querySelector(`.background_header_ctn`);
    if (!_ || !_) return;
    let _ = _.style.backgroundImage;
    _.style.backgroundImage = `url(${JSON.stringify(_)})`;
    let _ = _.style.backgroundColor,
      _ = _.classList.contains(`filled`);
    return (
      (_.style.backgroundColor = _ ?? ``),
      _.classList.toggle(`filled`, !!_),
      () => {
        ((_.style.backgroundImage = _),
          (_.style.backgroundColor = _),
          _.classList.toggle(`filled`, _));
      }
    );
  }, [_, _]);
}
export { _ as default };
