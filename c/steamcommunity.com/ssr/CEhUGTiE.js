function _(_) {
  return _ instanceof _ ? _.eResult == 84 : _ instanceof _ && _.status == 429;
}
function _(_, _) {
  return _ || _(_) ? !1 : _ < 3;
}
function _(_, _) {
  return _ == 84
    ? `#Error_TooManyRequests_Description`
    : _ == 10
      ? `#Error_Busy_Description`
      : _;
}
function _(_, _) {
  return _(_)
    ? `#Error_TooManyRequests_Description`
    : _(_ instanceof _ ? _.eResult : void 0, _);
}
