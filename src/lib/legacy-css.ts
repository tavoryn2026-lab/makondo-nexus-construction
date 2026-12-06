/**
 * Styles for browsers without CSS cascade layers (Safari before 15.4,
 * Chrome before 99, some older Android browsers).
 *
 * Tailwind 4 puts every rule inside `@layer`, and a browser that does not
 * know `@layer` drops those rules entirely, so the page shows as plain white
 * text. On such browsers only, this small inline script fetches the site's
 * own stylesheets, removes the layer wrappers (keeping every rule, in order),
 * points relative font URLs back at the stylesheet, and adds the result as a
 * style element. Modern browsers skip it after one feature check, and it
 * makes no request to any other origin.
 */

/** Removes `@layer` statements and wrappers, keeping their contents in order. */
export const UNLAYER_SOURCE = String.raw`function (css) {
  var out = "";
  var i = 0;
  var n = css.length;
  var stack = [];
  while (i < n) {
    var c = css[i];
    if (c === '"' || c === "'") {
      var j = i + 1;
      while (j < n && css[j] !== c) j += css[j] === "\\" ? 2 : 1;
      out += css.slice(i, j + 1);
      i = j + 1;
      continue;
    }
    if (c === "/" && css[i + 1] === "*") {
      var e = css.indexOf("*/", i + 2);
      i = e < 0 ? n : e + 2;
      continue;
    }
    if (c === "@" && css.slice(i, i + 7) === "@layer ") {
      var k = i + 7;
      while (k < n && css[k] !== "{" && css[k] !== ";") k++;
      if (css[k] === ";") {
        i = k + 1;
      } else {
        stack.push(true);
        i = k + 1;
      }
      continue;
    }
    if (c === "{") stack.push(false);
    if (c === "}") {
      if (stack.pop()) {
        i++;
        continue;
      }
    }
    out += c;
    i++;
  }
  return out;
}`;

/** The inline script: a feature check, then the fallback for older browsers. */
export const LEGACY_CSS_SCRIPT = `(function () {
  if (window.CSSLayerBlockRule || !window.fetch) return;
  var unlayer = ${UNLAYER_SOURCE};
  function run() {
    var links = document.querySelectorAll('link[rel="stylesheet"]');
    Array.prototype.forEach.call(links, function (link) {
      if (link.getAttribute("data-unlayered")) return;
      link.setAttribute("data-unlayered", "1");
      var href = link.href;
      if (new URL(href).origin !== location.origin) return;
      fetch(href)
        .then(function (r) { return r.ok ? r.text() : ""; })
        .then(function (css) {
          if (!css) return;
          css = unlayer(css).replace(/url\\((["']?)(?!data:|https?:|\\/)([^"')]+)\\1\\)/g, function (_, q, path) {
            return "url(" + q + new URL(path, href).href + q + ")";
          });
          var style = document.createElement("style");
          style.setAttribute("data-unlayered", href);
          style.textContent = css;
          document.head.appendChild(style);
        })
        .catch(function () {});
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();`;
