function _() {
  return _(_) === `desktop`;
}
function _() {
  return _(_) === `touch`;
}
function _(_ = !1) {
  let _ = [];
  return (
    _() ? _.push(`force_desktop`) : _.push(`responsive`),
    (_() || _) && _.push(`touch`),
    _.join(` `)
  );
}
function _() {
  (_(_, `desktop`), `location` in window && location.reload());
}
function _() {
  (_() && _(_), `location` in window && location.reload());
}
