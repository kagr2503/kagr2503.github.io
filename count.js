// Counts visits to our own pages with GoatCounter: no cookies, no names, no IP addresses kept.
// Pages call tally("name") for a step inside a page. Links with ?from=test are never counted.
(function () {
  "use strict";
  var from = (new URLSearchParams(location.search).get("from") || "").replace(/[^a-z0-9-]/gi, "").slice(0, 30);
  var off = location.hostname !== "kagr2503.github.io" || /(^|-)test$/.test(from), waiting = [], done = {};
  function send(name) { window.goatcounter.count({ path: name, title: name, event: true }); }
  window.tally = function (name) {
    if (off || done[name]) return;
    done[name] = true;
    if (window.goatcounter && window.goatcounter.count) send(name); else waiting.push(name);
  };
  if (off) return;
  window.goatcounter = { path: location.pathname.replace(/index\.html$/, "") };
  if (from) window.goatcounter.referrer = from;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.v5.js";
  s.crossOrigin = "anonymous";
  s.integrity = "sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ";
  s.setAttribute("data-goatcounter", "https://onemorelevelclub.goatcounter.com/count");
  s.onload = function () { waiting.splice(0).forEach(send); };
  document.head.appendChild(s);

  // The join steps, told apart by where each button goes.
  var game = { quiver: "arrow-escape", tumblepatch: "cropfall", nightgrove: "nightdoku" };
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]"), m;
    if (!a) return;
    if (/onemorelevelclub-testers/.test(a.href)) window.tally("join-1-group");
    else if ((m = a.href.match(/apps\/testing\/com\.kagr\.(\w+)/))) window.tally("join-2-tester-" + (game[m[1]] || m[1]));
    else if ((m = a.href.match(/details\?id=com\.kagr\.(\w+)/))) window.tally("join-3-install-" + (game[m[1]] || m[1]));
  });
})();
