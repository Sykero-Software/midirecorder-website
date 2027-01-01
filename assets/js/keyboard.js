/* The landing page's keyboard plays a short piece by itself, silently: keys light up and their notes rise out of them,
   like a recording being made. Without this script, or for readers who prefer reduced motion, the drawing stays still.
   It stops while it is off screen or the tab is hidden, and the button pauses it. */
(function () {
  var box = document.querySelector(".keyboard");
  if (!box || !window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var roll = box.querySelector(".roll");
  var keys = {};
  box.querySelectorAll("[data-m]").forEach(function (key) { keys[key.dataset.m] = key; });

  var BEAT = 0.62;     // seconds
  var SPEED = 20;      // drawing units a note rises per second
  var FLOOR = 64;      // where the keys begin; the roll is above it
  var LENGTH = 32;     // beats, then it starts over

  // [beat, MIDI note, beats]. Written for this page: Am7 - Fmaj7 - C - E7, twice, with a small melody on top.
  var piece = [];
  [[45, 52, 57, 60], [41, 48, 57, 60], [48, 52, 55, 60], [40, 52, 56, 59],
   [45, 52, 57, 60], [41, 48, 57, 60], [43, 50, 55, 59], [45, 52, 57, 60]].forEach(function (chord, bar) {
    piece.push([bar * 4, chord[0], 3.6]);
    [1, 2, 3, 2, 1, 2].forEach(function (voice, i) { piece.push([bar * 4 + 1 + i * 0.5, chord[voice], 0.45]); });
  });
  piece.push([0, 76, 1.4], [1.5, 74, 0.4], [2, 72, 1.8], [4, 69, 1.4], [5.5, 72, 0.4], [6, 76, 1.8],
    [8, 79, 1.4], [9.5, 76, 0.4], [10, 72, 0.9], [11, 74, 0.9], [12, 71, 2.6], [15, 68, 0.9],
    [16, 69, 0.9], [17, 72, 0.9], [18, 76, 1.8], [20, 77, 1.4], [21.5, 76, 0.4], [22, 72, 1.8],
    [24, 74, 0.9], [25, 71, 0.9], [26, 67, 0.9], [27, 71, 0.9], [28, 72, 0.9], [29, 69, 2.6]);
  piece.sort(function (a, b) { return a[0] - b[0]; });

  var clock = 0;       // seconds played
  var next = 0;        // index of the next note, counted over every round
  var live = [];       // notes on screen
  var last = null;
  var frame = 0;
  var visible = false;
  var paused = false;

  function add(note, start) {
    var key = keys[note[1]];
    var bar = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    bar.setAttribute("class", "note");
    bar.setAttribute("x", key.dataset.x);
    bar.setAttribute("width", key.dataset.w);
    bar.setAttribute("rx", "4");
    roll.appendChild(bar);
    live.push({ key: key, bar: bar, start: start, end: start + note[2] * BEAT, down: false });
  }

  function draw() {
    for (;;) {
      var note = piece[next % piece.length];
      var start = (Math.floor(next / piece.length) * LENGTH + note[0]) * BEAT;
      if (start > clock) break;
      add(note, start);
      next++;
    }
    live = live.filter(function (n) {
      var down = clock < n.end;
      if (down !== n.down) { n.key.classList.toggle("on", down); n.down = down; }
      var bottom = FLOOR - Math.max(0, clock - n.end) * SPEED;
      var top = FLOOR - (clock - n.start) * SPEED;
      if (bottom < 0) { n.bar.remove(); return false; }
      n.bar.setAttribute("y", top.toFixed(1));
      n.bar.setAttribute("height", Math.max(0, bottom - top - 1).toFixed(1));
      n.bar.setAttribute("opacity", down ? "1" : ".5");
      return true;
    });
  }

  function tick(now) {
    // A long gap between frames must not make the piece jump ahead.
    clock += last === null ? 0 : Math.min(0.1, (now - last) / 1000);
    last = now;
    draw();
    frame = requestAnimationFrame(tick);
  }

  function update() {
    var run = visible && !paused && !document.hidden;
    if (run && !frame) { last = null; frame = requestAnimationFrame(tick); }
    if (!run && frame) { cancelAnimationFrame(frame); frame = 0; }
  }

  var button = document.createElement("button");
  button.type = "button";
  button.className = "icon-button";
  function label() {
    button.setAttribute("aria-label", paused ? box.dataset.play : box.dataset.pause);
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
      (paused ? "M6 3l15 9-15 9z" : "M5 3h5v18H5zM14 3h5v18h-5z") + '"/></svg>';
  }
  button.addEventListener("click", function () { paused = !paused; label(); update(); });
  label();
  box.appendChild(button);

  // Begin with a few notes already in the air instead of an empty roll.
  roll.textContent = "";
  box.querySelectorAll(".on").forEach(function (key) { key.classList.remove("on"); });
  for (; clock < 3; clock += 0.1) draw();

  new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; update(); }).observe(box);
  document.addEventListener("visibilitychange", update);
})();
