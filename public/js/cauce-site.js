// Cauce IA · shared by every page (static pages, blog and the /equipo React app).
// The two settings below live only here:
//   UMAMI_ID      Umami Cloud website id (cookieless analytics, no banner needed). While it is the
//                 placeholder, the analytics script is not loaded at all.
//   WHATSAPP_URL  quick-contact link used by the floating button (the static pages also link it directly).
// A page can opt out of the floating button with data-no-whatsapp on <html> (Caye's page).
(function () {
  var UMAMI_ID = "ebd71624-2100-40d8-89a9-ad75b64da433";
  var WHATSAPP_URL = "https://wa.me/34616619907?text=Hola%2C%20vengo%20de%20cauce-ia.es%20y%20me%20gustar%C3%ADa%20saber%20m%C3%A1s";

  // Analytics: Umami counts clicks on any element with data-umami-event, also elements added later.
  if (UMAMI_ID && UMAMI_ID !== "UMAMI_ID") {
    var s = document.createElement("script");
    s.defer = true;
    s.src = "https://cloud.umami.is/script.js";
    s.setAttribute("data-website-id", UMAMI_ID);
    document.head.appendChild(s);
  }

  function tagLink(a) {
    if (a.hasAttribute("data-umami-event")) return;
    var href = a.getAttribute("href") || "";
    if (href.indexOf("mailto:") === 0) a.setAttribute("data-umami-event", "email");
    else if (href.indexOf("https://wa.me/") === 0) a.setAttribute("data-umami-event", "whatsapp");
  }

  function ready() {
    document.querySelectorAll("a[href^='mailto:'], a[href^='https://wa.me/']").forEach(tagLink);

    // The /equipo app renders its links after load: tag them as they appear.
    if (window.MutationObserver) {
      new MutationObserver(function (records) {
        records.forEach(function (r) {
          r.addedNodes.forEach(function (n) {
            if (n.nodeType !== 1) return;
            if (n.matches && n.matches("a[href]")) tagLink(n);
            if (n.querySelectorAll) n.querySelectorAll("a[href^='mailto:'], a[href^='https://wa.me/']").forEach(tagLink);
          });
        });
      }).observe(document.body, { childList: true, subtree: true });
    }

    if (document.documentElement.hasAttribute("data-no-whatsapp")) return;

    // Floating WhatsApp button, bottom right. On phones the page gets some bottom padding so the
    // button never sits on top of the last lines of the footer.
    var css = document.createElement("style");
    css.textContent =
      ".wa-float{position:fixed;right:20px;bottom:20px;z-index:900;width:52px;height:52px;border-radius:50%;" +
      "background:#25D366;color:#fff;display:flex;align-items:center;justify-content:center;" +
      "box-shadow:0 4px 14px rgba(0,0,0,.22);transition:transform .15s,box-shadow .15s;}" +
      ".wa-float:hover{transform:translateY(-2px);box-shadow:0 6px 18px rgba(0,0,0,.28);}" +
      ".wa-float:focus-visible{outline:3px solid #134E4A;outline-offset:3px;}" +
      ".wa-float svg{width:28px;height:28px;display:block;}" +
      "@media (max-width:600px){.wa-float{right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));width:48px;height:48px;}" +
      ".wa-float svg{width:26px;height:26px;}body{padding-bottom:72px;}}" +
      "@media print{.wa-float{display:none;}}";
    document.head.appendChild(css);

    var a = document.createElement("a");
    a.className = "wa-float";
    a.href = WHATSAPP_URL;
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("aria-label", document.documentElement.lang === "en" ? "Message us on WhatsApp" : "Escríbenos por WhatsApp");
    a.setAttribute("title", "WhatsApp");
    a.setAttribute("data-umami-event", "whatsapp");
    a.innerHTML =
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.21 4.24-9.45 9.46-9.45 2.53 0 4.9.99 6.69 2.77a9.4 9.4 0 0 1 2.77 6.69c0 5.21-4.24 9.45-9.44 9.45zm8.04-17.49A11.3 11.3 0 0 0 12.04.67C5.77.67.67 5.77.67 12.04c0 2 .52 3.96 1.52 5.68L.57 23.33l5.74-1.5a11.33 11.33 0 0 0 5.73 1.46h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.9-3.34-8.04z"/></svg>';
    document.body.appendChild(a);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready);
  else ready();
})();
