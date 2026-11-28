// Runs before first paint. Decides whether to show the boot sequence and
// whether motion is reduced, so the first frame is already correct.
(function () {
  var root = document.documentElement;
  var reduce = false;
  try {
    var saved = localStorage.getItem("motion");
    reduce = saved ? saved === "off" : matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {
    reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  root.classList.add("js");
  if (reduce) root.classList.add("reduce");

  // If the app or its content fails to load, fall back to the plain document:
  // drop the overlay and the "js" class, which hides the controls that need it.
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (t && t.tagName === "SCRIPT" && /\/(app|content|console)\.js/.test(t.src || "")) root.classList.remove("is-booting", "js");
  }, true);

  // The connect sequence plays once per device, and never on a slow or metered connection.
  var seen = false;
  try { seen = localStorage.getItem("booted") === "1"; } catch (e) {}
  var conn = navigator.connection;
  var slow = !!conn && (conn.saveData || /(^|-)(2g|3g)$/.test(conn.effectiveType || ""));
  if (!reduce && !seen && !slow) {
    root.classList.add("is-booting");
    // Safety net: if the app fails to load, never leave the overlay up.
    setTimeout(function () { root.classList.remove("is-booting"); }, 3000);
  }
})();
