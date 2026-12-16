/**
 * Calls `callback` once App Bridge has defined the custom element `tagName`.
 *
 * App Bridge does not define its elements in every frame, for example on a
 * page that it sends back into the Shopify admin. There the element has no
 * `show()` or `hide()` method, so a wrapper must not call them yet.
 *
 * Returns a function that cancels the call when it has not run yet.
 */
export function whenElementDefined(
  tagName: string,
  callback: () => void,
): () => void {
  if (typeof customElements === 'undefined') {
    return () => {};
  }

  if (customElements.get(tagName)) {
    callback();
    return () => {};
  }

  let cancelled = false;
  customElements
    .whenDefined(tagName)
    .then(() => {
      if (!cancelled) callback();
    })
    .catch(() => {});

  return () => {
    cancelled = true;
  };
}

/**
 * Whether App Bridge has defined the custom element `tagName`.
 */
export function isElementDefined(tagName: string) {
  return (
    typeof customElements !== 'undefined' &&
    customElements.get(tagName) !== undefined
  );
}
