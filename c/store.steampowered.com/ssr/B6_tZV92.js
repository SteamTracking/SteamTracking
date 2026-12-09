var _ = Object.seal({
  onMoveUp: _,
  onMoveDown: _,
});
Object.seal({
  onMoveRight: _,
  onMoveLeft: _,
});
function _(_, _) {
  if (_.is_repeat) return !1;
  let _ = _.GetRelativeDirection(_.button);
  return _ == _.FORWARD
    ? _.BFocusFirstChild(_.GAMEPAD)
    : _ == _.BACKWARD && _.BFocusLastChild(_.GAMEPAD);
}
function _(_) {
  return _.Element.checkVisibility();
}
