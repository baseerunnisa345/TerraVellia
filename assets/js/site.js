/* TerraVellia — site.js (public pages, < 15KB total with listing/article) */
(function () {
  "use strict";
  // Footer year
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = String(new Date().getFullYear());
  // Close the mobile category drawer when a nav link is tapped
  var toggle = document.getElementById("nav-toggle");
  if (toggle) {
    document.querySelectorAll(".main-nav a").forEach(function (a) {
      a.addEventListener("click", function () { toggle.checked = false; });
    });
  }
})();
/* AdSense (gardening.bilalmania.com only) */
(function(){if(location.hostname!=="gardening.bilalmania.com")return;var s=document.createElement("script");s.async=true;s.crossOrigin="anonymous";s.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5314498336592071";document.head.appendChild(s);var ins=document.createElement("ins");ins.className="adsbygoogle";ins.style.display="block";ins.setAttribute("data-ad-client","ca-pub-5314498336592071");ins.setAttribute("data-ad-slot","8558081099");ins.setAttribute("data-ad-format","auto");ins.setAttribute("data-full-width-responsive","true");var f=document.querySelector("footer");if(f&&f.parentNode)f.parentNode.insertBefore(ins,f);else document.body.appendChild(ins);(window.adsbygoogle=window.adsbygoogle||[]).push({});})();
