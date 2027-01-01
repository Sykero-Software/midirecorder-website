/* The landing page's keyboard plays Bach's Prelude in C major (BWV 846, bars 1 to 19) by itself, silently: keys light up, their
   notes rise out of them like a recording being made, and the chord is named as in the app. Without this script, or for readers who prefer reduced motion, the drawing stays still.
   It stops while it is off screen or the tab is hidden, and the button pauses it. */
(function () {
  var box = document.querySelector(".keyboard");
  if (!box || !window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var roll = box.querySelector(".roll");
  var keys = {};
  box.querySelectorAll("[data-m]").forEach(function (key) { keys[key.dataset.m] = key; });

  var STEP = 0.23;     // seconds, a sixteenth note
  var SPEED = 28;      // drawing units a note rises per second
  var FLOOR = 64;      // where the keys begin; the roll is above it

  // Every bar is one chord of five notes, broken in the same way twice.
  var bars = [
    ["C", 60, 64, 67, 72, 76], ["Dm7/C", 60, 62, 69, 74, 77], ["G7/B", 59, 62, 67, 74, 77], ["C", 60, 64, 67, 72, 76],
    ["Am/C", 60, 64, 69, 76, 81], ["D7/C", 60, 62, 66, 69, 74], ["G/B", 59, 62, 67, 74, 79], ["Cmaj7/B", 59, 60, 64, 67, 72],
    ["Am7", 57, 60, 64, 67, 72], ["D7", 50, 57, 62, 66, 72], ["G", 55, 59, 62, 67, 71], ["C♯dim7/G", 55, 58, 64, 67, 73],
    ["Dm/F", 53, 57, 62, 69, 74], ["Bdim7/F", 53, 56, 62, 65, 71], ["C/E", 52, 55, 60, 67, 72], ["Fmaj7/E", 52, 53, 57, 60, 65],
    ["Dm7", 50, 53, 57, 60, 65], ["G7", 43, 50, 55, 59, 65], ["C", 48, 52, 55, 60, 64]];
  var figure = [[1, 8], [2, 7], [3, 1], [4, 1], [5, 1], [3, 1], [4, 1], [5, 1]];  // [which note, how many steps]

  var clock = 0;       // seconds played
  var next = 0;        // the next step, counted over every round
  var live = [];       // notes on screen
  var last = null;
  var frame = 0;
  var visible = false;
  var paused = false;

  var chord = document.createElement("span");
  chord.className = "chord";
  chord.setAttribute("aria-hidden", "true");
  box.appendChild(chord);

  function add(pitch, start, steps) {
    var key = keys[pitch];
    var bar = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    bar.setAttribute("class", "note");
    bar.setAttribute("x", key.dataset.x);
    bar.setAttribute("width", key.dataset.w);
    bar.setAttribute("rx", "3");
    roll.appendChild(bar);
    live.push({ key: key, bar: bar, start: start, end: start + (steps - 0.1) * STEP, down: false });
  }

  function draw() {
    for (; next * STEP <= clock; next++) {
      var notes = bars[Math.floor(next / 16) % bars.length];
      var part = figure[next % 8];
      add(notes[part[0]], next * STEP, part[1]);
      if (next % 16 === 0) chord.textContent = notes[0];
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
