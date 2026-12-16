function _(_, _) {
  if (_[_]) {
    if (_ == `community_icon`) {
      let _ = _.asset_url_format
        .replace(/^steam\//, `images/`)
        .replace("${FILENAME}", `${_[_]}.jpg`)
        .replace(/\?.*$/, ``);
      return `${_.MEDIA_CDN_COMMUNITY_URL}${_}`;
    }
    if (typeof _[_] == `string`) {
      let _ = _.asset_url_format.replace("${FILENAME}", _[_]);
      return `${_.STORE_ITEM_BASE_URL}${_}`;
    }
  }
}
function _(_, _ = `full`) {
  let _ = ``;
  switch (_) {
    case `thumb`:
      _ = `.116x65`;
      break;
    case `600x338`:
      _ = `.600x338`;
      break;
    case `1920x1080`:
      _ = `.1920x1080`;
      break;
    case `full`:
      _ = ``;
      break;
    default:
      _(_, `Invalid size: ${_}`);
  }
  return (
    _.STORE_ITEM_BASE_URL + _.filename.replace(/\.([^.]+)(\?.*)?$/, `${_}.$1$2`)
  );
}
function _(_) {
  let { data: _ } = _(_),
    _ = _();
  if (_)
    return [
      ...(_.all_ages_screenshots || []),
      ...(!_ && _.mature_content_screenshots
        ? _.mature_content_screenshots
        : []),
    ].sort((_, _) => _.ordinal - _.ordinal);
}
function _(_, _ = !1) {
  let { data: _ } = _({
    appid: _,
  });
  if (_ !== void 0)
    return _ === null
      ? null
      : _ && _.library_capsule_2x
        ? _(_, `library_capsule_2x`)
        : _.library_capsule
          ? _(_, `library_capsule`)
          : `${_.STORE_ITEM_BASE_URL}steam/apps/${_}/portrait.png`;
}
function _(_, ..._) {
  let { data: _ } = _(_);
  return _(_, ..._);
}
function _(_, ..._) {
  let { data: _ } = _(_);
  return _(_, ..._);
}
function _(_, ..._) {
  if (!_?.asset_url_format) return;
  let _ = _.find((_) => {
    let _ = _[_];
    return typeof _ == `string` && _.trim() !== ``;
  });
  return _ && _(_, _);
}
