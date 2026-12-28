// Loads first, in old-style code, so that a browser too old for the app says so instead of staying on "Loading".
(function () {
  // Which phone this is, so that the style sheet can follow its habits. An iPad calls itself a Mac, but a Mac has no touch screen.
  var ua = navigator.userAgent, os = /Android/.test(ua) ? "android" : /iPhone|iPad|iPod/.test(ua) || /Macintosh/.test(ua) && navigator.maxTouchPoints > 1 ? "ios" : "";
  if (os) document.documentElement.setAttribute("data-os", os);
  var old = function () {
    var m = document.getElementById("main"); if (!m || window.HLready) return;
    m.innerHTML = '<div class="pad narrow" style="background:#fff;color:#12222f"><h1>The app could not start</h1><p>This browser may be too old, or the download may have been cut short. Your saved progress is safe.</p><p>First, close this page and open it again with a good connection. If that does not help, update your phone or browser. On an iPhone, open Settings, General, Software Update. The app needs iOS 15.4 or later.</p></div>';
  };
  window.addEventListener("error", function (e) { if (!window.HLready && (!e.target || e.target === window || e.target.tagName === "SCRIPT")) setTimeout(old, 300); }, true);
  window.addEventListener("load", function () { setTimeout(old, 6000); });
})();
