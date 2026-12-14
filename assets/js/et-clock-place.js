/* Move the live ET clock between the sidebar (desktop) and the
   pre-footer slot (mobile/tablet). Single DOM node, so the clock
   keeps running while it moves. */
(function () {
  "use strict";

  var section = document.querySelector(".et-clock-section");
  var slot = document.getElementById("et-clock-mobile-slot");
  var sidebar = document.querySelector(".sidebar");
  if (!section || !slot || !sidebar) return;

  var mq = window.matchMedia("(max-width: 900px)");

  function place() {
    if (mq.matches) {
      if (section.parentNode !== slot) slot.appendChild(section);
    } else if (section.parentNode !== sidebar) {
      sidebar.appendChild(section);
    }
  }

  place();
  window.addEventListener("load", place);
  window.addEventListener("pageshow", place);
  window.addEventListener("resize", place);
  window.addEventListener("orientationchange", place);
  if (mq.addEventListener) mq.addEventListener("change", place);
  else if (mq.addListener) mq.addListener(place);

  // Safety net: guarantees the clock follows the layout even if a
  // browser suppresses media-query events (cheap parent check).
  setInterval(place, 1500);
})();
