var _ = _(_()),
  _ = _.createContext({
    showDiscoveryQueue: (_) =>
      (window.location.href = `${_.STORE_BASE_URL}explore/next/${_}`),
    hideDiscoveryQueue: () => {},
    bQueueVisible: !1,
  }),
  _ = {
    include_assets: !0,
    include_trailers: !0,
    include_basic_info: !0,
    include_tag_count: 20,
    include_release: !0,
    include_platforms: !0,
  };
function _(_, _) {
  let { showDiscoveryQueue: _, ..._ } = _.useContext(_),
    _ = _.useCallback(() => _(_, _), [_, _, _]);
  return {
    ..._,
    showDiscoveryQueue: _,
  };
}
