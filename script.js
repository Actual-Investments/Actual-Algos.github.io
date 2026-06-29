/* Actual Algos — minimal site JS. No storage, no dependencies. */
(function () {
  "use strict";

  /* ---- Mobile nav toggle ---- */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    // close the menu after tapping a link
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---- Pricing: monthly / annual toggle ---- */
  var btnMonthly = document.getElementById("billMonthly");
  var btnAnnual = document.getElementById("billAnnual");

  function setPeriod(annual) {
    document.querySelectorAll(".plan__price").forEach(function (price) {
      var m = price.getAttribute("data-monthly");
      var a = price.getAttribute("data-annual");
      var amt = price.querySelector(".plan__amt");
      var per = price.querySelector(".plan__per");
      var sub = price.parentElement.querySelector(".plan__sub");
      if (annual) {
        amt.textContent = "$" + a;
        per.textContent = "/yr";
        if (sub) sub.textContent = "≈ $" + Math.round(a / 12) + "/mo · 2 months free";
      } else {
        amt.textContent = "$" + m;
        per.textContent = "/mo";
        if (sub) sub.textContent = "";
      }
    });
    btnMonthly.classList.toggle("is-active", !annual);
    btnAnnual.classList.toggle("is-active", annual);
    btnMonthly.setAttribute("aria-pressed", annual ? "false" : "true");
    btnAnnual.setAttribute("aria-pressed", annual ? "true" : "false");
  }
  if (btnMonthly && btnAnnual) {
    btnMonthly.addEventListener("click", function () { setPeriod(false); });
    btnAnnual.addEventListener("click", function () { setPeriod(true); });
  }

  /* ---- Refer-a-friend: copy link ---- */
  var copyBtn = document.getElementById("copyRefer");
  var referInput = document.getElementById("referLink");
  if (copyBtn && referInput) {
    copyBtn.addEventListener("click", function () {
      referInput.select();
      var done = function () { copyBtn.textContent = "Copied!"; setTimeout(function () { copyBtn.textContent = "Copy link"; }, 1600); };
      if (navigator.clipboard) {
        navigator.clipboard.writeText(referInput.value).then(done, function () { document.execCommand("copy"); done(); });
      } else {
        document.execCommand("copy"); done();
      }
    });
  }

  /* ---- Placeholder guards (checkout + notify not wired yet) ---- */
  document.querySelectorAll("[data-checkout]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      if (el.getAttribute("href") === "#") {
        e.preventDefault();
        alert("Checkout isn't wired up yet — drop your subscription tool's URL into the [CHECKOUT_URL] placeholder.");
      }
    });
  });
  var notifyBtn = document.querySelector("[data-notify]");
  if (notifyBtn) {
    notifyBtn.addEventListener("click", function () {
      var input = document.getElementById("notifyEmail");
      var hint = document.querySelector(".notify__hint");
      if (input && input.value && hint) { hint.textContent = "Thanks — but this isn't wired to a backend yet."; }
    });
  }
})();
