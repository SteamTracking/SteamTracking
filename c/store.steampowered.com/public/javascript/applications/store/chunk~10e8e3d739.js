import { _ } from "./main.js";
function _(_) {
  if (!_(`BrowserView.RegisterForMessageFromParent`))
    return {
      unregister: () => {},
    };
  let _ = _(),
    _ = (_, _) => _(_, _);
  return (
    _.add(_),
    {
      unregister: () => _.delete(_),
    }
  );
}
function _() {
  let _ = window.g_BrowserViewMessageListeners;
  if (_) return _;
  let _ = new Set();
  return (
    SteamClient.BrowserView.RegisterForMessageFromParent((_, _) => {
      _.forEach((_) => {
        try {
          _(_, _);
        } catch (_) {
          console.error(_);
        }
      });
    }),
    (window.g_BrowserViewMessageListeners = _),
    _
  );
}
