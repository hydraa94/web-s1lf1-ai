/* Subtle pointer response for the hero glow and screenshot frame. */
(function () {
  "use strict";

  var hero = document.querySelector(".hero");
  if (!hero) {
    return;
  }

  var shot = hero.querySelector(".hero-shot__frame");
  var finePointer = window.matchMedia
    ? window.matchMedia("(hover: hover) and (pointer: fine)")
    : null;
  var reducedMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;

  if (
    (finePointer && !finePointer.matches) ||
    (reducedMotion && reducedMotion.matches)
  ) {
    return;
  }

  var frame = 0;
  var lastX = 0;
  var lastY = 0;

  function clamp(value) {
    return Math.min(1, Math.max(0, value));
  }

  function render() {
    frame = 0;

    var heroRect = hero.getBoundingClientRect();
    var glowX = clamp((lastX - heroRect.left) / heroRect.width);
    var glowY = clamp((lastY - heroRect.top) / heroRect.height);

    hero.style.setProperty("--glow-x", (glowX * 100).toFixed(1) + "%");
    hero.style.setProperty("--glow-y", (glowY * 100).toFixed(1) + "%");

    if (!shot) {
      return;
    }

    var shotRect = shot.getBoundingClientRect();
    var nearShot =
      lastX >= shotRect.left - 48 &&
      lastX <= shotRect.right + 48 &&
      lastY >= shotRect.top - 48 &&
      lastY <= shotRect.bottom + 48;

    if (!nearShot) {
      shot.style.setProperty("--tilt-x", "0deg");
      shot.style.setProperty("--tilt-y", "0deg");
      return;
    }

    var x = clamp((lastX - shotRect.left) / shotRect.width);
    var y = clamp((lastY - shotRect.top) / shotRect.height);
    var tiltX = (y - 0.5) * -2.4;
    var tiltY = (x - 0.5) * 2.4;

    shot.style.setProperty("--tilt-x", tiltX.toFixed(2) + "deg");
    shot.style.setProperty("--tilt-y", tiltY.toFixed(2) + "deg");
  }

  function onPointerMove(event) {
    lastX = event.clientX;
    lastY = event.clientY;
    if (!frame) {
      frame = window.requestAnimationFrame(render);
    }
  }

  function reset() {
    hero.style.setProperty("--glow-x", "50%");
    hero.style.setProperty("--glow-y", "32%");

    if (shot) {
      shot.style.setProperty("--tilt-x", "0deg");
      shot.style.setProperty("--tilt-y", "0deg");
    }
  }

  hero.addEventListener("pointermove", onPointerMove, { passive: true });
  hero.addEventListener("pointerleave", reset, { passive: true });
})();
