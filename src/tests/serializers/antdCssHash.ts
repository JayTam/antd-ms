/**
 * Strip antd CSS-in-JS hash classes from DOM snapshots (antd 5+).
 * Matches Element nodes whose subtree still contains hash classnames;
 * after cleaning, the default DOM printer takes over.
 */
const HASH_RE = /(?:^|\s)css-(?:dev-only-)?do-not-override-[a-z0-9]+/g;

function stripHashClasses(root: Element) {
  const walk = (el: Element) => {
    if (typeof el.className === 'string' && HASH_RE.test(el.className)) {
      el.className = el.className.replace(HASH_RE, '').replace(/\s+/g, ' ').trim();
      if (!el.className) {
        el.removeAttribute('class');
      }
    }
    Array.from(el.children).forEach(walk);
  };
  walk(root);
}

module.exports = {
  test(val: unknown) {
    return (
      !!val &&
      typeof val === 'object' &&
      (val as Node).nodeType === 1 &&
      typeof (val as Element).outerHTML === 'string' &&
      /css-(?:dev-only-)?do-not-override-[a-z0-9]+/.test((val as Element).outerHTML)
    );
  },
  serialize(
    val: Element,
    config: unknown,
    indentation: unknown,
    depth: unknown,
    refs: unknown,
    printer: (v: unknown, c: unknown, i: unknown, d: unknown, r: unknown) => string,
  ) {
    const clone = val.cloneNode(true) as Element;
    stripHashClasses(clone);
    return printer(clone, config, indentation, depth, refs);
  },
};
