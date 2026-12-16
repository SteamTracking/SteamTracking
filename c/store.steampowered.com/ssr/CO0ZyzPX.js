var _ = _(_());
function _(_, _) {
  _.useEffect(() => {
    let _ = _.current;
    if (!_ || !_) return;
    let _ = 0,
      _ = () => {
        _ = 0;
        let _ = Math.abs(_.scrollLeft),
          _ = _.scrollWidth - _.clientWidth;
        (_.toggleAttribute(`data-more-before`, _ > 2),
          _.toggleAttribute(`data-more-after`, _ < _ - 2));
      },
      _ = () => {
        _ ||= requestAnimationFrame(_);
      };
    _.addEventListener(`scroll`, _, {
      passive: !0,
    });
    let _ = new ResizeObserver(_);
    return (
      _.observe(_),
      _(),
      () => {
        (_.removeEventListener(`scroll`, _),
          _.disconnect(),
          _ && cancelAnimationFrame(_));
      }
    );
  }, [_, _]);
}
