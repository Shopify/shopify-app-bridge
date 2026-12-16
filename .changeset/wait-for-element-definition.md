---
'@shopify/app-bridge-react': patch
---

`AppWindow`, `Modal`, and `SaveBar` now call `show()` and `hide()` only after App Bridge defines `s-app-window`, `ui-modal`, or `ui-save-bar`. Before, they threw `show is not a function` in a frame where App Bridge does not define the element, such as a page that it sends back into the Shopify admin.
