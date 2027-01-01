/* The landing page's keyboard plays Bach's Prelude in C major (BWV 846, bars 1 to 19) by itself: keys light up, their
   notes rise out of them like a recording being made, and the chord is named as in the app. Visitors can press the keys
   too; the piece then waits for them. Sound is off until the visitor presses a key or the sound button, and is
   synthesised here, without audio files. Once switched off with the button, pressing keys leaves it off.
   Everything stops while the keyboard is off screen or the tab is hidden. For readers who prefer reduced motion it
   starts paused. Without this script the drawing is a still picture. */
(function () {
  var box = document.querySelector(".keyboard");
  if (!box || !window.IntersectionObserver) return;
  var roll = box.querySelector(".roll");
  var drawing = box.querySelector("svg");
  var keys = {};
  box.querySelectorAll("[data-m]").forEach(function (key) { keys[key.dataset.m] = key; });

  var STEP = 0.23;     // seconds, a sixteenth note
  var SPEED = 28;      // drawing units a note rises per second
  var FLOOR = 64;      // where the keys begin; the roll is above it
  var WAIT = 3;        // seconds the piece waits after the visitor's last note

  // Every bar is one chord of five notes, broken in the same way twice.
  var bars = [
    ["C", 60, 64, 67, 72, 76], ["Dm7/C", 60, 62, 69, 74, 77], ["G7/B", 59, 62, 67, 74, 77], ["C", 60, 64, 67, 72, 76],
    ["Am/C", 60, 64, 69, 76, 81], ["D7/C", 60, 62, 66, 69, 74], ["G/B", 59, 62, 67, 74, 79], ["Cmaj7/B", 59, 60, 64, 67, 72],
    ["Am7", 57, 60, 64, 67, 72], ["D7", 50, 57, 62, 66, 72], ["G", 55, 59, 62, 67, 71], ["C♯dim7/G", 55, 58, 64, 67, 73],
    ["Dm/F", 53, 57, 62, 69, 74], ["Bdim7/F", 53, 56, 62, 65, 71], ["C/E", 52, 55, 60, 67, 72], ["Fmaj7/E", 52, 53, 57, 60, 65],
    ["Dm7", 50, 53, 57, 60, 65], ["G7", 43, 50, 55, 59, 65], ["C", 48, 52, 55, 60, 64]];
  var figure = [[1, 8], [2, 7], [3, 1], [4, 1], [5, 1], [3, 1], [4, 1], [5, 1]];  // [which note, how many steps]

  var clock = 0;       // seconds the roll has moved
  var origin = 0;      // the clock at which the piece began; moves on while the piece waits
  var next = 0;        // the piece's next step, counted over every round
  var resumeAt = 0;    // the piece waits until the clock reaches this
  var live = [];       // notes on screen
  var held = {};       // pointer id -> the note it holds down
  var last = null;
  var frame = 0;
  var visible = false;
  var paused = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Sound: a soft electric-piano tone with a little room around it ----
  var audio = null, output, wave, sound = false, muted = false;

  function startAudio() {
    audio = new (window.AudioContext || window.webkitAudioContext)();
    output = audio.createGain();
    var limiter = audio.createDynamicsCompressor();
    limiter.connect(audio.destination);
    output.connect(limiter);
    var length = audio.sampleRate * 1.4, echo = audio.createBuffer(2, length, audio.sampleRate);
    for (var side = 0; side < 2; side++) {
      var data = echo.getChannelData(side);
      for (var i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3);
    }
    var room = audio.createConvolver(), wet = audio.createGain();
    room.buffer = echo;
    wet.gain.value = 0.18;
    output.connect(room).connect(wet).connect(limiter);
    wave = audio.createPeriodicWave(new Float32Array(8), new Float32Array([0, 1, 0.42, 0.2, 0.12, 0.05, 0.03, 0.02]));
  }

  function setSound(on) {
    sound = on;
    if (on && !audio) startAudio();
    if (on) audio.resume();
    output.gain.setTargetAtTime(on ? 1 : 0, audio.currentTime, 0.03);
    showSound();
  }

  // `late`: how long ago the note began; a fixed delay evens that out, so the rhythm does not follow the frame rate.
  function strike(pitch, late, seconds) {
    if (!sound) return null;
    var start = audio.currentTime + Math.max(0, 0.05 - late);
    var hertz = 440 * Math.pow(2, (pitch - 69) / 12);
    var tone = audio.createOscillator(), filter = audio.createBiquadFilter(), level = audio.createGain();
    tone.setPeriodicWave(wave);
    tone.frequency.value = hertz;
    filter.frequency.setValueAtTime(Math.min(9000, hertz * 7), start);
    filter.frequency.exponentialRampToValueAtTime(hertz * 2, start + 1);
    level.gain.setValueAtTime(0.0001, start);
    level.gain.exponentialRampToValueAtTime(0.2, start + 0.006);
    level.gain.exponentialRampToValueAtTime(0.0008, start + 4);
    tone.connect(filter).connect(level).connect(output);
    tone.start(start);
    tone.stop(start + 4);
    var voice = { tone: tone, level: level };
    if (seconds) release(voice, start + seconds);
    return voice;
  }

  function release(voice, when) {
    if (!voice) return;
    voice.level.gain.setTargetAtTime(0.0001, when, 0.16);
    voice.tone.stop(when + 1.2);
  }

  // ---- The roll ----
  var chord = document.createElement("span");
  chord.className = "chord";
  chord.setAttribute("aria-hidden", "true");
  box.appendChild(chord);

  function add(pitch, start, end) {
    var key = keys[pitch];
    var bar = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    bar.setAttribute("class", "note");
    bar.setAttribute("x", key.dataset.x);
    bar.setAttribute("width", key.dataset.w);
    bar.setAttribute("rx", "3");
    roll.appendChild(bar);
    var note = { key: key, bar: bar, start: start, end: end };
    live.push(note);
    return note;
  }

  function playPiece() {
    for (; origin + next * STEP <= clock; next++) {
      var notes = bars[Math.floor(next / 16) % bars.length];
      var part = figure[next % 8];
      var start = origin + next * STEP, seconds = (part[1] - 0.1) * STEP;
      add(notes[part[0]], start, start + seconds);
      strike(notes[part[0]], clock - start, seconds + 0.25);
      chord.textContent = notes[0];
    }
  }

  function draw() {
    var down = new Set();
    live = live.filter(function (n) {
      var bottom = FLOOR - Math.max(0, clock - n.end) * SPEED;
      var top = FLOOR - (clock - n.start) * SPEED;
      if (bottom < 0) { n.bar.remove(); return false; }
      if (clock < n.end) down.add(n.key);
      n.bar.setAttribute("y", top.toFixed(1));
      n.bar.setAttribute("height", Math.max(0, bottom - top - 1).toFixed(1));
      n.bar.setAttribute("opacity", clock < n.end ? "1" : ".5");
      return true;
    });
    for (var pitch in keys) keys[pitch].classList.toggle("on", down.has(keys[pitch]));
  }

  function waiting() { return Object.keys(held).length > 0 || clock < resumeAt; }

  function advance(seconds) {
    clock += seconds;
    if (paused || waiting()) origin += seconds; else playPiece();
    draw();
  }

  function tick(now) {
    // A long gap between frames must not make the piece jump ahead.
    advance(last === null ? 0 : Math.min(0.1, (now - last) / 1000));
    last = now;
    frame = 0;
    update();
  }

  function update() {
    var run = visible && !document.hidden && (!paused || waiting());
    if (run && !frame) frame = requestAnimationFrame(tick);
    if (!run) { cancelAnimationFrame(frame); frame = 0; last = null; }
  }

  // ---- The visitor's own notes: press, or slide over the keys ----
  function press(event) {
    var target = document.elementFromPoint(event.clientX, event.clientY);
    var pitch = target && target.dataset && target.dataset.m;
    var before = held[event.pointerId];
    if (before && before.pitch === pitch) return;
    lift(event);
    if (!pitch) return;
    chord.textContent = "";
    // A finger may only be scrolling the page, so touch turns the sound on when it lifts (see lift).
    if (!sound && !muted && event.pointerType === "mouse") setSound(true);
    held[event.pointerId] = { pitch: pitch, note: add(+pitch, clock, Infinity), voice: strike(+pitch, 0.05) };
    draw();
    update();
  }

  function lift(event) {
    var mine = held[event.pointerId];
    if (!mine) return;
    delete held[event.pointerId];
    mine.note.end = Math.max(clock, mine.note.start + 0.05);
    if (mine.voice) release(mine.voice, audio.currentTime);
    if (!sound && !muted && event.type === "pointerup") {
      setSound(true);
      strike(+mine.pitch, 0.05, 0.4);
    }
    resumeAt = clock + WAIT;
    update();
  }

  drawing.addEventListener("pointerdown", function (event) {
    if (event.button) return;
    if (event.target.hasPointerCapture && event.target.hasPointerCapture(event.pointerId)) {
      event.target.releasePointerCapture(event.pointerId);  // touch captures by itself; sliding needs the key under the finger
    }
    press(event);
  });
  drawing.addEventListener("pointermove", function (event) { if (event.buttons && held[event.pointerId]) press(event); });
  ["pointerup", "pointercancel"].forEach(function (name) { window.addEventListener(name, lift); });
  drawing.addEventListener("pointerleave", lift);

  // ---- Buttons ----
  var buttons = document.createElement("div");
  buttons.className = "keyboard__buttons";
  box.appendChild(buttons);

  function button(look, onClick) {
    var element = document.createElement("button");
    element.type = "button";
    element.className = "icon-button";
    function show() {
      var now = look();
      element.setAttribute("aria-label", now[0]);
      element.title = now[0];
      element.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + now[1] + "</svg>";
    }
    element.addEventListener("click", function () { onClick(); show(); update(); });
    show();
    buttons.appendChild(element);
    return show;
  }

  var SPEAKER = '<path d="M3 9v6h4l6 5V4L7 9z"/>';
  var showSound = button(function () {
    return sound ? [box.dataset.soundOff, SPEAKER + '<path class="line" d="M16.5 8.5a5 5 0 0 1 0 7M19.5 5.5a9 9 0 0 1 0 13"/>']
      : [box.dataset.soundOn, SPEAKER + '<path class="line" d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>'];
  }, function () {
    muted = sound;
    setSound(!sound);
  });
  button(function () {
    return paused ? [box.dataset.play, '<path d="M6 3l15 9-15 9z"/>'] : [box.dataset.pause, '<path d="M5 3h5v18H5zM14 3h5v18h-5z"/>'];
  }, function () { paused = !paused; });

  // Begin with a few notes already in the air instead of an empty roll.
  roll.textContent = "";
  var startPaused = paused;
  paused = false;
  while (clock < 3) advance(0.1);
  paused = startPaused;

  new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; update(); }).observe(box);
  document.addEventListener("visibilitychange", update);
})();
