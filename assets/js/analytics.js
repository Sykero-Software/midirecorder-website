/* Google Analytics 4, loaded only after the visitor accepts it. Until then nothing is requested from
   Google and nothing is stored apart from the visitor's own answer. The measurement ID and the banner
   text are data-* attributes of this script's tag (content/<lang>/site.yaml); without an ID the pages
   do not include this script at all. */
(function () {
  var tag = document.currentScript;
  var id = tag.dataset.id;
  var key = "midirecorder-analytics";
  if (!id) return;

  function load() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id);
    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.appendChild(script);
  }

  function stored() {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function remember(choice) {
    try { localStorage.setItem(key, choice); } catch (e) {}
  }

  function banner() {
    var data = tag.dataset;
    var root = document.createElement("div");
    root.setAttribute("role", "region");
    root.setAttribute("aria-label", data.text);
    root.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:1000;box-sizing:border-box;" +
      "padding:12px 16px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;justify-content:center;" +
      "background:Canvas;color:CanvasText;border-top:1px solid #5a18ab;font:400 .9rem/1.4 system-ui,sans-serif;";
    var text = document.createElement("span");
    text.textContent = data.text;
    root.appendChild(text);
    [["accept", true], ["decline", false]].forEach(function (entry) {
      var button = document.createElement("button");
      button.type = "button";
      button.textContent = data[entry[0]];
      button.style.cssText = "padding:6px 14px;border-radius:8px;border:1px solid #5a18ab;cursor:pointer;" +
        "font:inherit;" + (entry[1] ? "background:#5a18ab;color:#fff;" : "background:transparent;color:inherit;");
      button.addEventListener("click", function () {
        remember(entry[1] ? "granted" : "denied");
        root.remove();
        if (entry[1]) load();
      });
      root.appendChild(button);
    });
    document.body.appendChild(root);
  }

  var choice = stored();
  if (choice === "granted") load();
  else if (choice === "denied") return;
  else if (document.body) banner();
  else document.addEventListener("DOMContentLoaded", banner);
})();
