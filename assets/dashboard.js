/* ==========================================================
   Hover tooltip for the payroll dashboard (Case 01).
   Marks carry data-tip-en / data-tip-vi; the text follows the
   active language. The same numbers are in the table view.
   ========================================================== */
(function () {
  function init() {
    var figs = document.querySelectorAll(".pd");
    for (var i = 0; i < figs.length; i++) wire(figs[i]);
  }

  function wire(fig) {
    var tip = document.createElement("div");
    tip.className = "pd-tip";
    tip.setAttribute("aria-hidden", "true");
    fig.appendChild(tip);
    var active = null;

    function hide() {
      tip.classList.remove("is-on");
      if (active) active.classList.remove("is-hover");
      active = null;
    }

    function move(ev) {
      var box = fig.getBoundingClientRect();
      var x = ev.clientX - box.left, y = ev.clientY - box.top;
      var w = tip.offsetWidth, h = tip.offsetHeight;
      var left = x + 14;
      if (left + w > box.width - 8) left = x - w - 14;
      if (left < 8) left = 8;
      var top = y - h - 12;
      if (top < 8) top = y + 16;
      tip.style.left = left + "px";
      tip.style.top = top + "px";
    }

    fig.addEventListener("pointermove", function (ev) {
      var t = ev.target.closest ? ev.target.closest("[data-tip-en]") : null;
      if (!t) { hide(); return; }
      if (t !== active) {
        if (active) active.classList.remove("is-hover");
        active = t;
        t.classList.add("is-hover");
        var lang = document.documentElement.getAttribute("data-ui-lang") === "vi" ? "vi" : "en";
        tip.textContent = t.getAttribute("data-tip-" + lang);
        tip.classList.add("is-on");
      }
      move(ev);
    });
    fig.addEventListener("pointerleave", hide);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
