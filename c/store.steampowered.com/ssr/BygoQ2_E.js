var _ = _(_(), 1),
  _ = `BvATwcUCrt0-`,
  _ = _(),
  _ = (0, _.createContext)({}),
  _ = (0, _.createContext)(() => {});
function _(_) {
  let [_, _] = (0, _.useState)({});
  return (0, _.jsx)(_.Provider, {
    value: _,
    children: (0, _.jsx)(_.Provider, {
      value: _,
      children: _.children,
    }),
  });
}
function _() {
  return (0, _.useContext)(_);
}
var _ = _(_(), 1),
  _ = _.memo(function (_) {
    let {
        accentColor: _ = `blue`,
        dullColor: _ = `greyneutral`,
        successColor: _ = `green`,
        warningColor: _ = `yellow`,
        errorColor: _ = `red`,
        bodyTextColor: _ = `text-light`,
        successTextColor: _ = `text-green`,
        warningTextColor: _ = `text-yellow`,
        errorTextColor: _ = `text-red`,
        breakpoints: _,
        variants: _,
        popoverPresentation: _,
        children: _,
        zoo: _,
        ..._
      } = _,
      _ = _({
        accentColor: _,
        dullColor: _,
        successColor: _,
        warningColor: _,
        errorColor: _,
        bodyTextColor: _,
        successTextColor: _,
        warningTextColor: _,
        errorTextColor: _,
      });
    return (0, _.jsx)(_, {
      children: (0, _.jsx)(_, {
        breakpoints: _,
        children: (0, _.jsx)(_, {
          children: (0, _.jsxs)(`div`, {
            className: (0, _.default)(_, `noOpinionatedGlobalStyles`),
            children: [
              _,
              (0, _.jsxs)(_, {
                ..._,
                accentColor: _,
                dullColor: _,
                successColor: _,
                warningColor: _,
                errorColor: _,
                bodyTextColor: _,
                successTextColor: _,
                warningTextColor: _,
                errorTextColor: _,
                variants: _,
                popoverPresentation: _,
                children: [_, !1],
              }),
            ],
          }),
        }),
      }),
    });
  });
function _(_) {
  let {
      accentColor: _,
      dullColor: _,
      successColor: _,
      warningColor: _,
      errorColor: _,
      bodyTextColor: _,
      successTextColor: _,
      warningTextColor: _,
      errorTextColor: _,
    } = _,
    _ = _.useMemo(
      () =>
        _({
          accentColor: _,
          dullColor: _,
          successColor: _,
          warningColor: _,
          errorColor: _,
          bodyTextColor: _,
          successTextColor: _,
          warningTextColor: _,
          errorTextColor: _,
        }),
      [_, _, _, _, _, _, _, _, _],
    );
  return (0, _.jsx)(`style`, {
    children: _,
  });
}
function _(_) {
  let { children: _ } = _,
    { formFactorOverride: _ } = _();
  return (0, _.jsx)(_, {
    formFactor: _,
    children: _,
  });
}
