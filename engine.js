(function () {
  const SAVE = "the1147_save_v1";
  const SLOTS = "the1147_slots_v1";
  const PROT = {
    A: { name: { en: "Rowan Hale", ja: "ローワン・ヘイル" }, short: { en: "Rowan", ja: "ローワン" }, color: "#8eb4c8" },
    B: { name: { en: "Nell Ward", ja: "ネル・ウォード" }, short: { en: "Nell", ja: "ネル" }, color: "#e0b15a" },
    C: { name: { en: "Mara Quinn", ja: "マラ・クイン" }, short: { en: "Mara", ja: "マラ" }, color: "#9ad0b8" },
    D: { name: { en: "Cass Renner", ja: "キャス・レナー" }, short: { en: "Cass", ja: "キャス" }, color: "#e07a6a" },
    P: { name: { en: "Prologue", ja: "序章" }, short: { en: "Prologue", ja: "序章" }, color: "#d7c7a4" },
    F: { name: { en: "Finale", ja: "終章" }, short: { en: "Finale", ja: "終章" }, color: "#ece6da" }
  };
  const ORDER = ["A", "B", "C", "D"];
  const HOURS = [18, 19, 20, 21];
  const ENDINGS = [
    { key: "TRUE_A", name: { en: "TRUE END · The bell at 23:41", ja: "TRUE END · 二十三時四十一分の鐘" } },
    { key: "TRUE_B", name: { en: "TRUE END · A quiet minute", ja: "TRUE END · 静かな一分" } },
    { key: "GOOD", name: { en: "GOOD END · The correction", ja: "GOOD END · 訂正" } },
    { key: "NORMAL_A", name: { en: "NORMAL END · Half the log", ja: "NORMAL END · 半分の記録" } },
    { key: "NORMAL_B", name: { en: "NORMAL END · 11:47", ja: "NORMAL END · 十一時四十七分" } }
  ];

  const $ = (s) => document.querySelector(s);
  const STORY = window.STORY || { chapters: {}, tips: {} };
  let S = null;
  let typing = null, paras = [], paraIndex = 0, waiting = false, busy = false, mode = null, autoTimer = null, lastChoice = null;

  function lang() { return (S && S.settings.lang) || "en"; }
  function t(key) { return (window.I18N[lang()] && window.I18N[lang()][key]) || window.I18N.en[key] || key; }
  function loc(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[lang()] || value.en || "";
  }
  function fresh() {
    return {
      edition: 1, started: false, flags: {}, work: null, status: {}, stale: {}, reads: {},
      badEnds: {}, endings: {}, tipsFound: {}, readNodes: {}, current: null, log: [],
      settings: { lang: "en", sound: true, volume: 0.6, speed: 1, font: 1, auto: 1 }
    };
  }
  function save() { try { localStorage.setItem(SAVE, JSON.stringify(S)); } catch (e) {} }
  function load() {
    try {
      const raw = localStorage.getItem(SAVE);
      if (raw) { S = Object.assign(fresh(), JSON.parse(raw)); S.settings = Object.assign(fresh().settings, S.settings || {}); return; }
    } catch (e) {}
    S = fresh();
  }
  function chapter(id) { return STORY.chapters[id]; }
  function flagOwner(f) { return f.split(".")[0]; }
  function truthy(v) { return v === true || (typeof v === "string" && v && v !== "false"); }
  function readFlag(f) {
    if (S.current && flagOwner(f) === S.current.chapter) return S.work ? S.work[f] : undefined;
    const v = S.flags[f];
    if (S.current && S.workReads && flagOwner(f) !== S.current.chapter) S.workReads[f] = v === undefined ? null : v;
    return v;
  }
  function evalCond(expr) {
    if (!expr) return true;
    return expr.split("||").some((part) => part.split("&&").every((atom) => {
      atom = atom.trim();
      let neg = false;
      while (atom.startsWith("!")) { neg = !neg; atom = atom.slice(1).trim(); }
      const res = truthy(readFlag(atom));
      return neg ? !res : res;
    }));
  }
  function setFlags(obj) {
    if (!obj) return;
    for (const k in obj) {
      if (S.current && S.work && flagOwner(k) === S.current.chapter) S.work[k] = obj[k];
      else S.flags[k] = obj[k];
    }
  }
  function chId(p, h) { return p + h; }
  function isCleared(id) { return S.status[id] === "cleared" && !S.stale[id]; }
  function hourOpen(h) {
    if (h === 0) return true;
    if (S.status.P00 !== "cleared") return false;
    if (h === 18) return true;
    if (h === 22) return HOURS.every((hh) => ORDER.every((p) => isCleared(chId(p, hh))));
    return HOURS.every((hh) => hh >= h || ORDER.every((p) => isCleared(chId(p, hh))));
  }
  function prereqs(id) {
    const ch = chapter(id); if (!ch) return [];
    const out = (ch.after || []).slice();
    if (/^[A-D]/.test(id)) {
      for (const nid in ch.nodes) {
        const e = ch.nodes[nid].if; if (!e) continue;
        (e.match(/[A-D][0-9]{2}\.[A-Za-z0-9_]+/g) || []).forEach((f) => {
          const o = flagOwner(f);
          if (o !== id && o.slice(1) === id.slice(1) && chapter(o) && !out.includes(o)) out.push(o);
        });
      }
    }
    return out;
  }
  function waitingFor(id) { return prereqs(id).filter((o) => !isCleared(o)); }
  function markStale(ch) {
    for (const other in S.reads) {
      if (other === ch || S.status[other] !== "cleared") continue;
      const r = S.reads[other] || {};
      for (const f in r) {
        if (flagOwner(f) !== ch) continue;
        const now = S.flags[f] === undefined ? null : S.flags[f];
        if (JSON.stringify(now) !== JSON.stringify(r[f])) { S.stale[other] = true; break; }
      }
    }
  }
  function commit(id) {
    for (const k of Object.keys(S.flags)) if (flagOwner(k) === id) delete S.flags[k];
    Object.assign(S.flags, S.work || {});
    S.reads[id] = Object.assign({}, S.workReads || {});
    S.work = null; S.workReads = null;
    S.status[id] = "cleared";
    S.stale[id] = false;
    markStale(id);
  }
  function applyI18n() {
    document.documentElement.lang = lang();
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.innerHTML = t(key);
    });
    document.body.dataset.font = String(S.settings.font);
    const adv = $("#adv");
    if (adv) adv.setAttribute("aria-label", t("next"));
  }
  function show(name) {
    document.querySelectorAll(".screen").forEach((el) => el.classList.toggle("active", el.id === "screen-" + name));
  }
  function toast(msg) {
    const el = $("#toast"); el.textContent = msg; el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), 1400);
  }
  function setBg(key) {
    const art = window.ART[key] || window.ART.black;
    const next = $("#bg0").classList.contains("on") ? $("#bg1") : $("#bg0");
    const prev = next.id === "bg0" ? $("#bg1") : $("#bg0");
    next.innerHTML = art; next.classList.add("on"); prev.classList.remove("on");
    document.body.classList.toggle("cg", String(key).indexOf("cg_") === 0);
    if (window.GameAudio.setPlace) window.GameAudio.setPlace(key);
    if (S.current) S.current.bg = key;
  }
  function setNameplate(node) {
    const plate = $("#nameplate");
    if (!plate) return;
    const cast = (node && node.cast) || [];
    const key = cast[0];
    const map = { rowan: PROT.A, nell: PROT.B, mara: PROT.C, cass: PROT.D, ned: { short: { en: "Ned", ja: "ネッド" } }, pike: { short: { en: "Pike", ja: "パイク" } }, ivy: { short: { en: "Ivy", ja: "アイビー" } }, tom: { short: { en: "Tom", ja: "トム" } } };
    if (!key || !map[key]) { plate.classList.remove("show"); plate.textContent = ""; return; }
    plate.textContent = loc(map[key].short || map[key].name);
    plate.classList.add("show");
  }
  function setCast(list) {
    const box = $("#chara"); box.innerHTML = "";
    (list || []).slice(0, 3).forEach((k, i, arr) => {
      if (!window.CHARA[k]) return;
      const el = document.createElement("div");
      el.className = "ch on";
      el.style.left = ({ 1: [50], 2: [32, 68], 3: [22, 50, 78] }[arr.length][i]) + "%";
      el.innerHTML = window.CHARA[k];
      box.appendChild(el);
    });
    if (S.current) S.current.cast = list || [];
  }
  const TIP_LABEL = {
    "Marrow Star": { en: "Marrow Star", ja: "マロウ・スター" },
    "sailing 1147": { en: "sailing 1147", ja: "便1147" },
    "Bell & Salt": { en: "Bell & Salt", ja: "ベル＆ソルト" },
    "Pike Line": { en: "Pike Line", ja: "パイク・ライン" },
    "cold store": { en: "cold store", ja: "冷蔵室" },
    "Night Signal": { en: "Night Signal", ja: "ナイト・シグナル" },
    "dispatch log": { en: "dispatch log", ja: "通信記録" },
    "return half": { en: "return half", ja: "帰り半分" },
    "memorial order": { en: "memorial order", ja: "慰霊の指示" }
  };
  function fmt(p) {
    return String(p).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]))
      .replace(/\[\[(.+?)\]\]/g, (_, term) => `<span class="tip" data-tip="${term}">${loc(TIP_LABEL[term]) || term}</span>`);
  }
  function speed() { return [0, 18, 36][S.settings.speed] || 0; }
  function scrollText() {
    const box = $("#textbox");
    if (!box) return;
    box.scrollTop = box.scrollHeight;
    box.classList.toggle("more-above", box.scrollTop > 4);
  }
  function finishTyping() {
    if (!typing) return;
    clearInterval(typing.timer); typing.el.textContent = typing.full; typing.el.classList.remove("typing"); typing = null;
    scrollText();
  }
  function appendPara(text, instant) {
    String(text).replace(/\[\[(.+?)\]\]/g, (_, term) => { S.tipsFound[term] = true; return _; });
    const el = document.createElement("p");
    $("#text").appendChild(el);
    S.log.push({ t: text, c: false }); if (S.log.length > 300) S.log.shift();
    const plain = text.replace(/\[\[|\]\]/g, "");
    if (instant || speed() === 0 || mode === "skip") { el.innerHTML = fmt(text); scrollText(); return; }
    el.classList.add("typing");
    let i = 0;
    typing = { el, full: plain, timer: setInterval(() => {
      i++; el.textContent = plain.slice(0, i);
      scrollText();
      if (i >= plain.length) { clearInterval(typing.timer); el.innerHTML = fmt(text); el.classList.remove("typing"); typing = null; scrollText(); afterPara(); }
    }, speed()) };
    scrollText();
  }
  function afterPara() {
    if (paraIndex >= paras.length) showChoicesOrNext();
    else if (mode === "auto") scheduleAuto();
  }
  function scheduleAuto() {
    clearTimeout(autoTimer);
    autoTimer = setTimeout(() => { if (mode === "auto") advance(); }, 700 + S.settings.auto * 400);
  }
  function nodeText(node) {
    const text = node.text;
    if (!text) return [];
    if (Array.isArray(text)) return text;
    return text[lang()] || text.en || [];
  }
  function refreshStoryLang() {
    if (!S.current || !S.current.node) return;
    const ch = chapter(S.current.chapter);
    if (!ch) return;
    const node = ch.nodes[S.current.node];
    if (!node || node.if) return;
    finishTyping();
    if (node.place) {
      $("#place").textContent = loc(node.place);
      if (S.current) S.current.place = node.place;
    } else if (S.current && S.current.place) {
      $("#place").textContent = loc(S.current.place);
    }
    paras = nodeText(node);
    const shown = Math.min(paraIndex, paras.length);
    const box = $("#text");
    if (!box) return;
    box.innerHTML = "";
    for (let i = 0; i < shown; i++) {
      const el = document.createElement("p");
      el.innerHTML = fmt(paras[i]);
      box.appendChild(el);
    }
    paraIndex = shown;
    if (waiting) showChoicesOrNext();
    setNameplate(node);
    scrollText();
  }
  function showNode(id, instant) {
    const ch = chapter(S.current.chapter);
    const node = ch.nodes[id];
    if (!node) return;
    S.current.node = id; S.current.para = 0; waiting = false;
    $("#choices").classList.remove("show"); $("#choices").innerHTML = "";
    if (node.if) { showNode(evalCond(node.if) ? node.then : node.else, instant); return; }
    if (node.bg) setBg(node.bg);
    if (node.bgm) window.GameAudio.playBGM(node.bgm);
    if (node.sfx) window.GameAudio.sfx(node.sfx);
    if (node.cast) setCast(node.cast);
    setNameplate(node);
    if (node.set) setFlags(node.set);
    if (node.place) {
      $("#place").textContent = loc(node.place);
      S.current.place = node.place;
    }
    S.readNodes[id] = true;
    $("#text").innerHTML = "";
    paras = nodeText(node); paraIndex = 0;
    if (instant) {
      paras.forEach((p) => appendPara(p, true));
      paraIndex = paras.length;
      showChoicesOrNext();
    } else advance(true);
    save();
  }
  function showChoicesOrNext() {
    const node = chapter(S.current.chapter).nodes[S.current.node];
    if (node.choices) {
      waiting = true;
      const box = $("#choices"); box.innerHTML = ""; box.classList.add("show");
      node.choices.forEach((c, i) => {
        if (c.if && !evalCond(c.if)) return;
        const b = document.createElement("button");
        b.className = "choice"; b.textContent = loc(c.text);
        b.onclick = () => choose(i, c);
        box.appendChild(b);
      });
      scrollText();
      return;
    }
    if (node.badEnd) { fail(node); return; }
    if (node.end) { finishChapter(node); return; }
    if (node.ending) { finishEnding(node); return; }
  }
  function choose(i, c) {
    window.GameAudio.sfx("decide");
    lastChoice = { chapter: S.current.chapter, node: S.current.node, index: i };
    S.current.lastChoice = lastChoice;
    setFlags(c.set);
    S.log.push({ t: loc(c.text), c: true });
    $("#choices").classList.remove("show");
    waiting = false;
    showNode(c.next);
  }
  function advance(first) {
    const card = $("#chapter-card");
    if (card && card.classList.contains("show")) { card.click(); return; }
    if (busy || waiting) return;
    if (typing) { finishTyping(); afterPara(); return; }
    if (!first && paraIndex < paras.length) {
      appendPara(paras[paraIndex++], false);
      if (!typing) afterPara();
      return;
    }
    if (first) {
      if (paraIndex < paras.length) {
        appendPara(paras[paraIndex++], false);
        if (!typing) afterPara();
      } else showChoicesOrNext();
      return;
    }
    const node = chapter(S.current.chapter).nodes[S.current.node];
    if (node.next) showNode(node.next);
    else showChoicesOrNext();
  }
  function fail(node) {
    window.GameAudio.sfx("bad");
    S.status[S.current.chapter] = "bad";
    S.badEnds[S.current.node] = true;
    S.work = null;
    overlay(`<div class="ov-title bad">${t("badEnd")}</div>
      <div class="ov-hint"><b>${t("hint")}</b><p>${loc(node.hint)}</p>
      ${node.cause ? `<p>${t("cause")}: ${node.cause.join(", ")}</p>` : ""}</div>
      <button class="ov-btn primary" id="ov-retry">${t("retry")}</button>
      <button class="ov-btn" id="ov-chart">${t("toChart")}</button>`);
    $("#ov-retry").onclick = () => {
      closeOverlay();
      const back = S.current.lastChoice;
      startChapter(S.current.chapter, true);
      if (back) showNode(back.node, true);
    };
    $("#ov-chart").onclick = () => { closeOverlay(); openChart(); };
    save();
  }
  function finishChapter(node) {
    commit(S.current.chapter);
    overlay(`<div class="ov-title">${t("chapterEnd")}</div>
      <p>${loc(chapter(S.current.chapter).title)}</p>
      <button class="ov-btn primary" id="ov-chart">${t("nextHour")}</button>`);
    $("#ov-chart").onclick = () => { closeOverlay(); openChart(); };
    save();
  }
  function finishEnding(node) {
    commit("F22");
    S.endings[node.ending] = true;
    const lines = (nodeText(node) || []).map((p) => `<p>${fmt(p)}</p>`).join("");
    overlay(`<div class="ov-title">${t("ending")}</div>
      <p>${loc((ENDINGS.find((e) => e.key === node.ending) || {}).name)}</p>
      <div class="ov-end">${lines}</div>
      <button class="ov-btn primary" id="ov-chart">${t("toChart")}</button>`);
    $("#ov-chart").onclick = () => { closeOverlay(); openChart(); };
    save();
  }
  function overlay(html) { const o = $("#overlay"); o.innerHTML = `<div class="ov-box">${html}</div>`; o.classList.add("show"); }
  function closeOverlay() { $("#overlay").classList.remove("show"); $("#overlay").innerHTML = ""; }
  function startChapter(id, resumeSame) {
    const ch = chapter(id); if (!ch) return;
    if (id !== "P00" && id !== "F22" && !hourOpen(ch.hour)) { toast(t("needHour")); return; }
    if (id === "F22" && !hourOpen(22)) { toast(t("needHour")); return; }
    const wait = waitingFor(id);
    if (wait.length) { toast(t("needOrder") + " " + wait.join(", ")); return; }
    if (ch.keepOut && !evalCond(ch.keepOut.cond)) {
      overlay(`<div class="ov-title">${t("hold")}</div><p>${loc(ch.keepOut.hint)}</p><button class="ov-btn" id="ov-close">${t("close")}</button>`);
      $("#ov-close").onclick = closeOverlay;
      return;
    }
    S.started = true;
    const keepChoice = resumeSame ? S.current && S.current.lastChoice : null;
    S.current = { chapter: id, node: null, lastChoice: keepChoice, bg: "black", cast: [] };
    S.work = {}; S.workReads = {};
    show("game");
    const card = $("#chapter-card");
    card.classList.remove("show");
    card.onclick = null;
    $("#hud-chara").textContent = loc(PROT[ch.protagonist].short);
    $("#hud-time").textContent = ch.hour ? String(ch.hour).padStart(2, "0") + ":00" : "";
    window.GameAudio.init();
    window.GameAudio.playBGM(id === "P00" || id === "F22" ? "night" : "calm");
    if (resumeSame && keepChoice && keepChoice.node) {
      showNode(keepChoice.node, true);
      return;
    }
    const who = loc(PROT[ch.protagonist].name);
    const hourLabel = ch.hour ? String(ch.hour).padStart(2, "0") + ":00" : "";
    card.innerHTML = `<div class="card"><div class="who">${who}${hourLabel ? " · " + hourLabel : ""}</div><h2>${loc(ch.title)}</h2><p>${loc(ch.summary)}</p><div class="card-go">${t("beginHour")}</div></div>`;
    card.classList.add("show");
    const dismiss = () => {
      if (!card.classList.contains("show")) return;
      card.classList.remove("show");
      card.onclick = null;
      window.GameAudio.sfx("page");
      showNode(ch.start);
    };
    card.onclick = dismiss;
  }
  function cellClass(id, hour) {
    const ch = chapter(id);
    const hold = ch && ch.keepOut && !evalCond(ch.keepOut.cond);
    const locked = id === "F22" ? !hourOpen(22) : (!hourOpen(hour) || waitingFor(id).length);
    return ["fl-cell", locked ? "locked" : "", S.status[id] === "cleared" ? "cleared" : "", S.status[id] === "bad" ? "bad" : "", S.stale[id] ? "stale" : "", hold ? "hold" : ""].join(" ");
  }
  function cellHtml(id, hour, who) {
    const ch = chapter(id);
    const title = id === "F22" ? t("finale") : (ch ? loc(ch.title) : "");
    return `<div class="${cellClass(id, hour)}" data-ch="${id}"><small>${who ? who + " · " : ""}${id}</small><b>${title}</b></div>`;
  }
  function openChart() {
    show("flow");
    const grid = $("#flow-grid");
    let board = `<div></div>` + HOURS.map((h) => `<div class="fl-h">${String(h).padStart(2, "0")}:00</div>`).join("") + `<div class="fl-h">${t("finale")}</div>`;
    ORDER.forEach((p) => {
      board += `<div class="fl-name"><b>${loc(PROT[p].short)}</b></div>`;
      HOURS.forEach((h) => { board += cellHtml(chId(p, h), h); });
      if (p === "A") board += `<div class="${cellClass("F22", 22)} fin" data-ch="F22">${t("finale")}<br>22:00</div>`;
    });
    let stack = HOURS.map((h) => `<section class="fl-hour"><h3>${String(h).padStart(2, "0")}:00</h3>` + ORDER.map((p) => cellHtml(chId(p, h), h, loc(PROT[p].short))).join("") + `</section>`).join("");
    stack += `<section class="fl-hour"><h3>22:00</h3><div class="${cellClass("F22", 22)} fl-cell fin" data-ch="F22"><small>F22</small><b>${t("finale")}</b></div></section>`;
    grid.innerHTML = board;
    let mobile = grid.parentElement.querySelector(".fl-stack");
    if (!mobile) {
      mobile = document.createElement("div");
      mobile.className = "fl-stack";
      grid.parentElement.appendChild(mobile);
    }
    mobile.innerHTML = stack;
    $("#flow-sub").textContent = "";
    grid.parentElement.querySelectorAll("[data-ch]").forEach((el) => {
      el.onclick = () => {
        const id = el.getAttribute("data-ch");
        if (id === "F22" && !hourOpen(22)) { toast(t("needHour")); return; }
        startChapter(id);
      };
    });
  }
  function openSettings() {
    overlay(`<div class="ov-title">${t("settings")}</div>
      <div class="settings">
        <label>${t("language")}<select id="set-lang"><option value="en">English</option><option value="ja">日本語</option></select></label>
        <label>${t("sound")}<select id="set-sound"><option value="1">${t("on")}</option><option value="0">${t("off")}</option></select></label>
        <label>${t("volume")}<input id="set-vol" type="range" min="0" max="1" step="0.05"></label>
        <label>${t("textSpeed")}<select id="set-speed"><option value="0">${t("fast")}</option><option value="1">${t("normal")}</option><option value="2">${t("slow")}</option></select></label>
        <label>${t("fontSize")}<select id="set-font"><option value="0">${t("small")}</option><option value="1">${t("normal")}</option><option value="2">${t("large")}</option></select></label>
      </div>
      <button class="ov-btn" id="ov-close">${t("close")}</button>`);
    $("#set-lang").value = S.settings.lang;
    $("#set-sound").value = S.settings.sound ? "1" : "0";
    $("#set-vol").value = S.settings.volume;
    $("#set-speed").value = String(S.settings.speed);
    $("#set-font").value = String(S.settings.font);
    $("#set-lang").onchange = (e) => {
      S.settings.lang = e.target.value; applyI18n(); save();
      if (S.current && chapter(S.current.chapter)) {
        const ch = chapter(S.current.chapter);
        $("#hud-chara").textContent = loc(PROT[ch.protagonist].short);
        refreshStoryLang();
      }
      openSettings();
    };
    $("#set-sound").onchange = (e) => { S.settings.sound = e.target.value === "1"; window.GameAudio.setEnabled(S.settings.sound); save(); };
    $("#set-vol").oninput = (e) => { S.settings.volume = Number(e.target.value); window.GameAudio.setVolume(S.settings.volume); save(); };
    $("#set-speed").onchange = (e) => { S.settings.speed = Number(e.target.value); save(); };
    $("#set-font").onchange = (e) => { S.settings.font = Number(e.target.value); applyI18n(); save(); };
    $("#ov-close").onclick = closeOverlay;
  }
  function openMenu() {
    overlay(`<div class="ov-title">${t("menu")}</div><div class="menu-grid">
      <button class="ov-btn" id="m-save">${t("save")}</button>
      <button class="ov-btn" id="m-load">${t("load")}</button>
      <button class="ov-btn" id="m-set">${t("settings")}</button>
      <button class="ov-btn" id="m-arc">${t("archive")}</button>
      <button class="ov-btn" id="m-chart">${t("timetable")}</button>
      <button class="ov-btn" id="m-title">${t("title")}</button>
    </div><button class="ov-btn" id="ov-close">${t("close")}</button>`);
    $("#m-save").onclick = openSave;
    $("#m-load").onclick = openLoad;
    $("#m-set").onclick = openSettings;
    $("#m-arc").onclick = openArchive;
    $("#m-chart").onclick = () => { closeOverlay(); openChart(); };
    $("#m-title").onclick = () => { closeOverlay(); bootTitle(); };
    $("#ov-close").onclick = closeOverlay;
  }
  function slots() { try { return JSON.parse(localStorage.getItem(SLOTS) || "[]"); } catch (e) { return []; } }
  function openSave() {
    const a = slots();
    overlay(`<div class="ov-title">${t("save")}</div>` + [0, 1, 2, 3].map((i) => `<button class="ov-btn" data-slot="${i}">${t("slot")} ${i + 1} · ${a[i] ? (a[i].current && a[i].current.chapter) || t("saved") : t("empty")}</button>`).join("") + `<button class="ov-btn" id="ov-close">${t("close")}</button>`);
    document.querySelectorAll("[data-slot]").forEach((b) => b.onclick = () => {
      const a = slots(); a[Number(b.dataset.slot)] = S; localStorage.setItem(SLOTS, JSON.stringify(a)); toast(t("saved")); closeOverlay();
    });
    $("#ov-close").onclick = closeOverlay;
  }
  function openLoad() {
    const a = slots();
    overlay(`<div class="ov-title">${t("load")}</div>` + [0, 1, 2, 3].map((i) => `<button class="ov-btn" data-slot="${i}">${t("slot")} ${i + 1} · ${a[i] ? t("saved") : t("empty")}</button>`).join("") + `<button class="ov-btn" id="ov-close">${t("close")}</button>`);
    document.querySelectorAll("[data-slot]").forEach((b) => b.onclick = () => {
      const a = slots(); const slot = a[Number(b.dataset.slot)]; if (!slot) return;
      S = Object.assign(fresh(), slot); applyI18n(); closeOverlay(); toast(t("loaded"));
      if (S.current && S.current.chapter) { show("game"); startChapter(S.current.chapter, true); }
      else bootTitle();
    });
    $("#ov-close").onclick = closeOverlay;
  }
  function openArchive() {
    const ends = ENDINGS.filter((e) => S.endings[e.key]).map((e) => `<p>${loc(e.name)}</p>`).join("") || `<p>${t("noneYet")}</p>`;
    const bads = Object.keys(S.badEnds).map((k) => `<p>${k}</p>`).join("") || `<p>${t("noneYet")}</p>`;
    const tips = Object.keys(S.tipsFound).map((k) => `<p>${loc(TIP_LABEL[k]) || k}</p>`).join("") || `<p>${t("noneYet")}</p>`;
    overlay(`<div class="ov-title">${t("archive")}</div><h3>${t("archiveEnds")}</h3>${ends}<h3>${t("archiveBad")}</h3>${bads}<h3>${t("archiveTips")}</h3>${tips}<button class="ov-btn" id="ov-close">${t("close")}</button>`);
    $("#ov-close").onclick = closeOverlay;
  }
  function openLog() {
    overlay(`<div class="ov-title">${t("log")}</div>` + S.log.map((l) => `<p class="log-p ${l.c ? "choice" : ""}">${fmt(l.t)}</p>`).join("") + `<button class="ov-btn" id="ov-close">${t("close")}</button>`);
    $("#ov-close").onclick = closeOverlay;
  }
  function bootTitle() {
    show("title");
    $("#title-bg").innerHTML = window.ART.title;
    $("#btn-continue").style.display = S.started ? "" : "none";
    applyI18n();
    if (!bootTitle.armed) {
      bootTitle.armed = true;
      const startTitleSound = () => {
        window.GameAudio.init();
        window.GameAudio.setPlace("title");
        window.GameAudio.playBGM("title");
      };
      document.addEventListener("pointerdown", startTitleSound, { once: true });
    }
  }
  function bind() {
    $("#btn-new").onclick = () => {
      if (S.started && !confirm(t("newGameConfirm"))) return;
      const langKeep = S.settings.lang;
      S = fresh(); S.settings.lang = langKeep; S.started = true; save();
      startChapter("P00");
    };
    $("#btn-continue").onclick = () => {
      if (S.status.P00 !== "cleared") startChapter("P00");
      else openChart();
    };
    $("#btn-load").onclick = openLoad;
    $("#btn-archive").onclick = openArchive;
    $("#btn-settings").onclick = openSettings;
    $("#btn-lang").onclick = () => {
      S.settings.lang = lang() === "en" ? "ja" : "en";
      applyI18n();
      save();
    };
    $("#btn-flow").onclick = openChart;
    $("#btn-menu").onclick = openMenu;
    $("#flow-menu").onclick = openMenu;
    $("#flow-back").onclick = () => { if (S.current) show("game"); else bootTitle(); };
    $("#btn-log").onclick = openLog;
    $("#btn-auto").onclick = () => { mode = mode === "auto" ? null : "auto"; $("#btn-auto").classList.toggle("on", mode === "auto"); if (mode === "auto") scheduleAuto(); };
    $("#btn-skip").onclick = () => { mode = mode === "skip" ? null : "skip"; $("#btn-skip").classList.toggle("on", mode === "skip"); if (mode === "skip") advance(); };
    $("#btn-hide").onclick = () => {
      const reading = $("#reading");
      reading.style.visibility = reading.style.visibility === "hidden" ? "" : "hidden";
    };
    $("#bg").onclick = () => {
      if ($("#reading").style.visibility === "hidden") $("#reading").style.visibility = "";
    };
    let press = null;
    const textbox = $("#textbox");
    textbox.addEventListener("pointerdown", (e) => {
      press = { x: e.clientX, y: e.clientY, top: textbox.scrollTop };
    });
    textbox.addEventListener("pointerup", (e) => {
      if (!press) return;
      const moved = Math.hypot(e.clientX - press.x, e.clientY - press.y) > 10;
      const scrolled = Math.abs(textbox.scrollTop - press.top) > 2;
      press = null;
      if (moved || scrolled || e.target.closest(".tip")) return;
      window.GameAudio.sfx("click");
      advance();
    });
    textbox.addEventListener("scroll", () => {
      textbox.classList.toggle("more-above", textbox.scrollTop > 4);
    });
    $("#adv").onclick = () => { window.GameAudio.sfx("click"); advance(); };
    $("#adv").setAttribute("aria-label", t("next"));
    document.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        if ($("#overlay").classList.contains("show")) return;
        advance();
      }
      if (e.key === "Escape") openMenu();
      if (e.key === "a" || e.key === "A") $("#btn-auto").click();
      if (e.key === "s" || e.key === "S") $("#btn-skip").click();
    });
    document.addEventListener("click", (e) => {
      const tip = e.target.closest("[data-tip]");
      if (!tip) return;
      const term = tip.getAttribute("data-tip");
      const body = loc((STORY.tips[term] || {}));
      const pop = document.createElement("div");
      pop.className = "tip-pop";
      pop.innerHTML = `<div class="tip-box"><div class="tip-term">${loc(TIP_LABEL[term]) || term}</div><p>${body || term}</p><button class="ov-btn">${t("close")}</button></div>`;
      pop.onclick = () => pop.remove();
      document.body.appendChild(pop);
    });
  }
  load();
  window.GameAudio.setEnabled(S.settings.sound);
  window.GameAudio.setVolume(S.settings.volume);
  applyI18n();
  bind();
  bootTitle();
  const unlock = () => {
    window.GameAudio.init();
    window.GameAudio.setEnabled(S.settings.sound);
    window.GameAudio.setVolume(S.settings.volume);
  };
  document.addEventListener("pointerdown", unlock, { once: true });
})();
