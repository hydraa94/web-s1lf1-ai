/* Draws a quiet ASCII field behind the hero, revealed around the pointer. */
(function () {
  "use strict";

  var canvas = document.querySelector("[data-hero-ascii]");
  if (!canvas) {
    return;
  }

  var hero = canvas.closest(".hero");
  var context = canvas.getContext("2d");
  if (!hero || !context) {
    return;
  }

  var characters = [".", ":", "+", "*", "/", "\\", "|", "-", "="];
  var frame = 0;

  function draw() {
    frame = 0;

    var rect = hero.getBoundingClientRect();
    var width = Math.max(1, Math.round(rect.width));
    var height = Math.max(1, Math.round(rect.height));
    var ratio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);

    var spacing = width < 640 ? 16 : 19;
    var fontSize = width < 640 ? 10 : 12;

    context.font = fontSize + "px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    context.textAlign = "center";
    context.textBaseline = "middle";

    for (var y = spacing / 2; y < height; y += spacing) {
      for (var x = spacing / 2; x < width; x += spacing) {
        var nx = x / width;
        var ny = y / height;
        var wave = Math.sin(nx * 14 + ny * 9) + Math.cos(nx * 7 - ny * 13);
        var index = Math.floor(((wave + 2) / 4) * characters.length);
        var character = characters[Math.max(0, Math.min(characters.length - 1, index))];
        var alpha = 0.16 + 0.22 * (0.5 + 0.5 * Math.sin(nx * 21 + ny * 17));

        context.fillStyle = "rgba(196, 181, 253, " + alpha.toFixed(3) + ")";
        context.fillText(character, x, y);
      }
    }
  }

  function schedule() {
    if (!frame) {
      frame = window.requestAnimationFrame(draw);
    }
  }

  draw();

  if (typeof window.ResizeObserver === "function") {
    new ResizeObserver(schedule).observe(hero);
  } else {
    window.addEventListener("resize", schedule, { passive: true });
  }
})();
