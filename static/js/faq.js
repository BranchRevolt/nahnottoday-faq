(function () {
  "use strict";

  // Opens the answer named in the address, so a link can point at one question.
  function openTarget() {
    var el = document.getElementById(location.hash.slice(1));
    if (!el || !el.matches("details.fq")) return;
    el.open = true;
    el.scrollIntoView();
  }

  document.addEventListener("click", function (e) {
    var summary = e.target.closest("details.fq > summary");
    if (!summary) return;
    var item = summary.parentElement;
    history.replaceState(null, "", item.open ? location.pathname : "#" + item.id);
  });

  window.addEventListener("hashchange", openTarget);
  openTarget();
})();
