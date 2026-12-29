(function () {
  const A = {};
  let ctx, master, bgmGain, ambGain, sfxGain;
  let enabled = true, volume = 0.6;
  let current = null, place = null, clock = null, step = 0;
  let ambNodes = [];

  function ensure() {
    if (ctx) return true;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = enabled ? volume : 0;
      master.connect(ctx.destination);
      bgmGain = ctx.createGain(); bgmGain.gain.value = 0.18; bgmGain.connect(master);
      ambGain = ctx.createGain(); ambGain.gain.value = 0.16; ambGain.connect(master);
      sfxGain = ctx.createGain(); sfxGain.gain.value = 0.55; sfxGain.connect(master);
      return true;
    } catch (e) { return false; }
  }

  function envGain(gain, t, a, d, s, r, peak) {
    gain.gain.cancelScheduledValues(t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(peak, t + a);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, peak * s), t + a + d);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + a + d + r);
  }

  function tone(opt) {
    if (!ensure()) return;
    const t = opt.t == null ? ctx.currentTime : opt.t;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    const f = ctx.createBiquadFilter();
    o.type = opt.type || "sine";
    o.frequency.setValueAtTime(opt.f, t);
    if (opt.slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, opt.slide), t + (opt.dur || 0.4));
    f.type = "lowpass";
    f.frequency.value = opt.lp || 4200;
    o.connect(f); f.connect(g); g.connect(opt.dest || sfxGain);
    envGain(g, t, opt.a || 0.01, opt.d || 0.08, opt.s == null ? 0.35 : opt.s, opt.r || 0.2, opt.g || 0.08);
    o.start(t);
    o.stop(t + (opt.a || 0.01) + (opt.d || 0.08) + (opt.r || 0.2) + 0.05);
  }

  function noiseBuffer(seconds) {
    const n = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < n; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    return buf;
  }

  function burst(opt) {
    if (!ensure()) return;
    const t = opt.t == null ? ctx.currentTime : opt.t;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer(Math.max(0.2, opt.dur || 0.3));
    const f = ctx.createBiquadFilter();
    f.type = opt.type || "bandpass";
    f.frequency.value = opt.f || 800;
    f.Q.value = opt.q || 0.8;
    const g = ctx.createGain();
    src.connect(f); f.connect(g); g.connect(opt.dest || sfxGain);
    envGain(g, t, opt.a || 0.01, 0.05, 0.4, opt.dur || 0.25, opt.g || 0.08);
    src.start(t);
    src.stop(t + (opt.dur || 0.3) + 0.05);
  }

  const themes = {
    title: { notes: [196, 233, 294, 247], bass: 98, step: 1.7, type: "sine" },
    calm: { notes: [174, 220, 261, 220], bass: 87, step: 1.55, type: "triangle" },
    night: { notes: [146, 174, 220, 164], bass: 73, step: 1.85, type: "sine" },
    tense: { notes: [130, 155, 146, 185], bass: 65, step: 1.15, type: "triangle" },
    sad: { notes: [164, 196, 246, 185], bass: 82, step: 2.05, type: "sine" },
    radio: { notes: [220, 277, 330, 247], bass: 110, step: 1.25, type: "triangle" },
    bell: { notes: [261, 329, 392, 329], bass: 130, step: 1.9, type: "sine" }
  };

  function stopAmb() {
    ambNodes.forEach((n) => { try { n.stop(); } catch (e) {} });
    ambNodes = [];
  }

  function startAmb(kind) {
    if (!ensure()) return;
    stopAmb();
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer(2.4);
    src.loop = true;
    const f = ctx.createBiquadFilter();
    const g = ctx.createGain();
    if (kind === "water") { f.type = "lowpass"; f.frequency.value = 480; g.gain.value = 0.55; }
    else if (kind === "booth") { f.type = "bandpass"; f.frequency.value = 1400; f.Q.value = 0.6; g.gain.value = 0.18; }
    else if (kind === "room") { f.type = "lowpass"; f.frequency.value = 280; g.gain.value = 0.22; }
    else if (kind === "cold") { f.type = "highpass"; f.frequency.value = 900; g.gain.value = 0.12; }
    else { f.type = "lowpass"; f.frequency.value = 360; g.gain.value = 0.2; }
    src.connect(f); f.connect(g); g.connect(ambGain);
    src.start();
    ambNodes.push(src);
    if (kind === "water") {
      const hum = ctx.createOscillator();
      const hg = ctx.createGain();
      hum.type = "sine"; hum.frequency.value = 46;
      hg.gain.value = 0.03;
      hum.connect(hg); hg.connect(ambGain);
      hum.start();
      ambNodes.push(hum);
      const lap = ctx.createOscillator();
      const lg = ctx.createGain();
      lap.type = "sine"; lap.frequency.value = 0.12;
      lg.gain.value = 0.04;
      lap.connect(lg);
      lg.connect(g.gain);
      lap.start();
      ambNodes.push(lap);
    }
  }

  function placeKind(key) {
    if (!key) return "room";
    if (key.indexOf("pier") === 0 || key === "ferry" || key === "memorial" || key === "under" || key === "title" || key.indexOf("cg_bell") === 0) return "water";
    if (key === "booth") return "booth";
    if (key === "store" || key === "store_in" || key === "cg_scratch") return "cold";
    return "room";
  }

  function tick() {
    if (!current || !enabled) return;
    const th = themes[current] || themes.night;
    const t = ctx.currentTime;
    const note = th.notes[step % th.notes.length];
    tone({ f: note, t, type: th.type, dur: th.step * 0.9, a: 0.08, d: 0.3, s: 0.25, r: th.step * 0.55, g: 0.045, dest: bgmGain, lp: 1800 });
    tone({ f: th.bass, t, type: "sine", a: 0.12, d: 0.4, s: 0.3, r: th.step * 0.6, g: 0.035, dest: bgmGain, lp: 600 });
    if (step % 4 === 0) tone({ f: note * 2, t: t + 0.2, type: "sine", a: 0.2, d: 0.4, s: 0.15, r: 0.8, g: 0.012, dest: bgmGain, lp: 2400 });
    step++;
  }

  A.init = function () {
    if (ensure() && ctx.state !== "running") ctx.resume().catch(() => {});
  };
  A.setEnabled = function (on) {
    enabled = on;
    if (ctx) master.gain.setTargetAtTime(on ? volume : 0, ctx.currentTime, 0.05);
  };
  A.setVolume = function (v) {
    volume = v;
    if (ctx && enabled) master.gain.setTargetAtTime(v, ctx.currentTime, 0.05);
  };
  A.setPlace = function (key) {
    place = key;
    if (!ensure()) return;
    startAmb(placeKind(key));
  };
  A.playBGM = function (key) {
    if (!ensure()) return;
    if (current === key) return;
    current = key;
    step = 0;
    if (clock) clearInterval(clock);
    if (bgmGain) {
      bgmGain.gain.cancelScheduledValues(ctx.currentTime);
      bgmGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      bgmGain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.8);
    }
    tick();
    const th = themes[key] || themes.night;
    clock = setInterval(tick, th.step * 1000);
  };
  A.sfx = function (key) {
    if (!ensure()) return;
    const t = ctx.currentTime;
    if (key === "click") tone({ f: 1480, t, type: "sine", a: 0.002, d: 0.02, s: 0.1, r: 0.04, g: 0.05 });
    else if (key === "decide") {
      tone({ f: 392, t, type: "triangle", a: 0.005, d: 0.05, s: 0.2, r: 0.12, g: 0.06 });
      tone({ f: 523, t: t + 0.07, type: "sine", a: 0.005, d: 0.06, s: 0.2, r: 0.16, g: 0.045 });
    } else if (key === "bad") {
      tone({ f: 196, t, type: "sawtooth", a: 0.02, d: 0.2, s: 0.4, r: 0.5, g: 0.05, lp: 700 });
      tone({ f: 147, t: t + 0.28, type: "sine", a: 0.02, d: 0.3, s: 0.4, r: 0.7, g: 0.06, lp: 500 });
      tone({ f: 55, t: t + 0.5, type: "sine", a: 0.04, d: 0.4, s: 0.5, r: 1.1, g: 0.08 });
    } else if (key === "horn") {
      tone({ f: 98, t, type: "sawtooth", a: 0.08, d: 0.2, s: 0.7, r: 0.7, g: 0.07, lp: 700 });
      tone({ f: 146, t, type: "sine", a: 0.1, d: 0.2, s: 0.6, r: 0.8, g: 0.05, lp: 900 });
      burst({ t, dur: 0.7, f: 220, g: 0.04, a: 0.08 });
    } else if (key === "bell") {
      [523, 784, 1046].forEach((f, i) => tone({ f, t: t + i * 0.01, type: "sine", a: 0.004, d: 0.2, s: 0.25, r: 1.4, g: 0.05 / (i + 1) }));
    } else if (key === "door") {
      tone({ f: 90, slide: 48, t, type: "triangle", a: 0.004, d: 0.08, s: 0.2, r: 0.18, g: 0.1 });
      burst({ t, dur: 0.08, f: 600, g: 0.06 });
    } else if (key === "page") {
      burst({ t, dur: 0.09, f: 1800, g: 0.04, type: "highpass" });
    } else if (key === "phone") {
      [0, 0.38].forEach((dt) => {
        tone({ f: 440, t: t + dt, type: "sine", a: 0.01, d: 0.08, s: 0.4, r: 0.12, g: 0.05 });
        tone({ f: 480, t: t + dt, type: "sine", a: 0.01, d: 0.08, s: 0.3, r: 0.12, g: 0.03 });
      });
    } else if (key === "splash") {
      burst({ t, dur: 0.55, f: 380, g: 0.1, a: 0.02, q: 0.5 });
      tone({ f: 70, slide: 36, t, type: "sine", a: 0.01, d: 0.12, s: 0.3, r: 0.4, g: 0.07 });
    } else if (key === "lock") {
      tone({ f: 820, t, type: "square", a: 0.002, d: 0.02, s: 0.1, r: 0.04, g: 0.03, lp: 1600 });
      tone({ f: 240, t: t + 0.05, type: "triangle", a: 0.002, d: 0.04, s: 0.1, r: 0.08, g: 0.04 });
    } else if (key === "step") {
      burst({ t, dur: 0.06, f: 240, g: 0.04 });
    } else if (key === "static") {
      burst({ t, dur: 0.28, f: 1600, g: 0.05, q: 0.4 });
    } else if (key === "gull") {
      tone({ f: 980, slide: 720, t, type: "sine", a: 0.02, d: 0.08, s: 0.2, r: 0.18, g: 0.03 });
      tone({ f: 860, slide: 640, t: t + 0.16, type: "sine", a: 0.02, d: 0.08, s: 0.2, r: 0.2, g: 0.025 });
    } else if (key === "oven") {
      burst({ t, dur: 0.4, f: 180, g: 0.05, type: "lowpass" });
    }
  };
  A.stop = function () {
    if (clock) clearInterval(clock);
    clock = null; current = null;
    stopAmb();
  };
  window.GameAudio = A;
})();
