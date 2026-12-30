import { points, draw } from "./spots.js";
const en = document.documentElement.lang === "en",
  t = (zh, us) => (en ? us : zh),
  $ = (s) => document.querySelector(s);
const names = t(
  [
    "午后猫咪咖啡馆",
    "樱花下的便利店",
    "海边的夏日列车",
    "深夜魔法杂货铺",
    "雨夜里的日式小镇",
    "星空下的梦境花园",
  ],
  [
    "Cat Café",
    "Sakura Store",
    "Summer Train",
    "Magic Shop",
    "Rainy Town",
    "Dream Garden",
  ],
);
const levels = t(
  ["入门", "简单", "普通", "困难", "挑战", "地狱"],
  ["Intro", "Easy", "Normal", "Hard", "Expert", "Extreme"],
);
const params = new URLSearchParams(location.search),
  preview = params.has("bubble") || self !== top;
const icons = {
  sound: "M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8 M19 5q7 7 0 14",
  mute: "M3 9h4l5-5v16l-5-5H3z M16 9l6 6m0-6-6 6",
  time: "M10 2h4m-2 0v3m0 4v4l3 2M12 5a8 8 0 1 0 .01 0",
  score: "M20 12a8 8 0 1 1-8-8h3M9 11l3 3 9-10",
  hint: "M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9z M10 21h4",
  go: "M6 4l13 8-13 8z",
};
const icon = (k) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" fill="${k === "go" ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
const event = (k) => window.bublaxyEvent?.(k),
  pics = [...document.querySelectorAll(".pic")],
  modal = $("dialog");
let level = 0,
  img,
  phase = "loading",
  spots = [],
  found = [],
  seed,
  remaining = 30000,
  end,
  muted = false,
  audio,
  played = 0,
  bonus,
  hinted,
  report,
  theme = false;
const fmt = (i) => String(i + 1).padStart(2, "0");
function save(k, v) {
  try {
    localStorage.setItem("spark:" + k, v);
  } catch {}
}
function read(k) {
  try {
    return localStorage.getItem("spark:" + k);
  } catch {}
}

function sound() {
  $("#sound").innerHTML = icon(muted ? "mute" : "sound");
  $("#sound").ariaLabel = muted
    ? t("开启音效", "Sound on")
    : t("关闭音效", "Mute");
}
function beep(freq) {
  if (muted) return;
  try {
    audio ??= new AudioContext();
    audio.resume();
    let o = audio.createOscillator(),
      g = audio.createGain();
    o.frequency.value = freq;
    g.gain.value = 0.065;
    g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.16);
    o.connect(g).connect(audio.destination);
    o.start();
    o.stop(audio.currentTime + 0.17);
  } catch {}
}
function buttons(target, items) {
  target.replaceChildren();
  for (const [label, fn, cls] of items) {
    const b = document.createElement("button");
    b.className = cls || "minor";
    b.innerHTML = label;
    b.onclick = fn;
    target.append(b);
  }
}
function dialog(html, items) {
  modal.removeAttribute("aria-labelledby");
  modal.innerHTML = html + "<div></div>";
  buttons(modal.lastChild, items);
  if (!modal.open) modal.showModal();
}
modal.oncancel = (e) => {
  if (phase === "paused" || phase === "done") e.preventDefault();
};
function hud() {
  $("#hint").innerHTML =
    icon("hint") +
    (hinted && phase === "play" ? t("已用", "Used") : t("提示", "Hint"));
  $("#clockTrack").style.setProperty("--left", remaining / 30000);
  $("#clockTrack").classList.toggle("urgent", remaining <= 5000);
  $("#time").innerHTML =
    icon("time") +
    ("00:" + String(Math.ceil(remaining / 1000)).padStart(2, "0"));
  $("#time").classList.toggle("urgent", remaining <= 5000);
  $("#score").innerHTML = icon("score") + found.length + " / 10";
  $("#hint").disabled = phase !== "play" || hinted;
}
function select(i) {
  modal.close();
  $("#compare")?.remove();
  phase = "loading";
  document.body.className = "";
  level = (i + 6) % 6;
  found = [];
  remaining = 30000;
  hud();
  $("#lang").search = level ? "?scene=" + level : "";
  $("strong").textContent = fmt(level) + " · " + names[level];
  $("small").textContent = levels[level];
  [...$("nav").children].forEach((b, j) => {
    b.setAttribute("aria-pressed", level === j);
    const record = best(j);
    b.querySelector("span").textContent = fmt(j) + (record === 10 ? " ★" : "");
    b.title = b.ariaLabel =
      names[j] + (record ? t(" · 最佳 ", " · Best ") + record + "/10" : "");
  });
  pics.forEach((p) => p.replaceChildren());
  buttons($("#controls"), []);
  const photo = (img = new Image());
  photo.onload = () => {
    if (img !== photo) return;
    render([]);
    phase = "idle";
    buttons($("#controls"), [
      [icon("go") + t("开始挑战", "Start challenge"), start, "primary"],
      [t("今日挑战", "Daily puzzle"), daily],
    ]);
  };
  photo.onerror = () => {
    if (img === photo) {
      event("spark_error");
      buttons($("#controls"), [
        [
          t("图片加载失败，点击重试", "Image unavailable · Retry"),
          () => select(level),
        ],
      ]);
    }
  };
  photo.src = "/spark/" + (level + 1) + ".webp";
}
function daily() {
  const d = new Date(),
    key = Math.floor(
      Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000,
    );
  select(key % 6);
  const photo = img,
    ready = photo.onload;
  photo.onload = () => {
    if (photo === img) {
      ready();
      start(key);
    }
  };
}
function render(active) {
  pics.forEach((p, side) => {
    const c = document.createElement("canvas");
    c.width = 1536;
    c.height = 1024;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0, c.width, c.height);
    for (const spot of active) if (spot.side === side) draw(ctx, img, spot);
    p.replaceChildren(c);
  });
}
function start(value) {
  if (phase !== "idle" && phase !== "done" && phase !== "review") return;
  modal.close();
  beep(550);
  seed = Number.isInteger(value)
    ? value
    : crypto.getRandomValues(new Uint32Array(1))[0];
  let state = seed;
  const random = () =>
    (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296;
  spots = points[level]
    .map(([x, y, r, type, change, zh, us]) => ({
      label: t(zh, us),
      x,
      y,
      r,
      type,
      change,
      side: random() < 0.5 ? 0 : 1,
      key: random(),
    }))
    .sort((a, b) => a.key - b.key)
    .slice(0, 10);
  render(spots);
  found = [];
  hinted = bonus = theme = revealed = false;
  remaining = 30000;
  $("#compare")?.remove();
  document.body.className = "play";
  window.scrollTo(0, 0);
  event(played++ ? "spark_replay" : "spark_start");
  resume();
}
function resume() {
  modal.close();
  phase = "play";
  end = performance.now() + remaining;
  hud();
  buttons($("#controls"), [
    [t("Ⅱ　暂停", "Ⅱ　Pause"), pause],
    [
      muted ? t("开启音效", "Sound on") : t("关闭音效", "Mute"),
      () => {
        $("#sound").click();
        $("#controls").lastChild.textContent = muted
          ? t("开启音效", "Sound on")
          : t("关闭音效", "Mute");
      },
    ],
  ]);
}
function tick() {
  if (phase !== "play") return false;
  const old = remaining;
  remaining = Math.max(0, end - performance.now());
  $("#clockTrack").style.setProperty("--left", remaining / 30000);
  if (Math.ceil(old / 1000) !== Math.ceil(remaining / 1000)) hud();
  if (!remaining) {
    finish();
    return false;
  }
  return true;
}
function pause() {
  if (!tick()) return;
  phase = "paused";
  dialog("<h2>" + t("挑战暂停", "Paused") + "</h2>", [
    [t("继续挑战", "Resume"), resume, "primary"],
    [t("放弃本局", "Quit round"), () => select(level)],
  ]);
}
function mark({ x, y, r }, cls = "") {
  for (const p of pics) {
    const el = document.createElement("i");
    el.className = "ring " + cls;
    if (r) el.style.width = Math.max(9, (r + 3) / 1.92) + "%";
    el.style.left = x / 3.84 + "%";
    el.style.top = y / 2.56 + "%";
    p.append(el);
    if (cls === "miss") setTimeout(() => el.remove(), 350);
  }
}
function tap(e) {
  if (!tick()) return;
  const rect = e.currentTarget.getBoundingClientRect(),
    x = ((e.clientX - rect.left) * 384) / rect.width,
    y = ((e.clientY - rect.top) * 256) / rect.height;
  const distance = (s) => Math.hypot(x - s.x, y - s.y);
  const spot = spots
    .filter(
      (s) => distance(s) <= Math.max(s.r + 5, 15, (16 * 384) / rect.width),
    )
    .sort((a, b) => distance(a) - distance(b))[0];
  if (!spot) {
    mark({ x, y }, "miss");
    beep(165);
    return;
  }
  if (found.includes(spot)) return;
  spot.time = (bonus ? 60000 : 30000) - remaining;
  found.push(spot);
  if (spot.hint)
    document.querySelectorAll(".glow").forEach((el) => el.remove());
  mark(spot);
  hud();
  beep(660 + found.length * 50);
  if (found.length === 10) finish();
}
function hint() {
  if (!tick() || hinted) return;
  hinted = true;
  event("spark_hint");
  hud();
  const s = spots.find((o) => !found.includes(o));
  s.hint = true;
  for (const p of pics) {
    const el = document.createElement("i");
    el.className = "glow";
    el.style.left = s.x / 3.84 + "%";
    el.style.top = s.y / 2.56 + "%";
    p.append(el);
    setTimeout(() => el.remove(), 1600);
  }
}
function init() {
  muted = read("mute") === "1";
  sound();
  $("#sound").onclick = () => {
    muted = !muted;
    save("mute", +muted);
    sound();
    beep(730);
  };
  $("#help").ariaLabel = t("玩法说明", "How to play");
  $("#help").onclick = () =>
    dialog(
      "<h2>" +
        t("你看见了什么？", "What do you see?") +
        "</h2><p>" +
        $("details").lastChild.textContent +
        "</p><p>" +
        t(
          "每局可用一次提示。今日挑战每天换题，普通模式每局随机。人格解读仅供娱乐。",
          "One hint per round. Daily puzzles rotate each day. Regular rounds shuffle every time. Results are just for fun.",
        ) +
        "</p>",
      [[t("知道了", "Got it"), () => modal.close(), "primary"]],
    );
  $("#prev").ariaLabel = t("上一关", "Previous scene");
  $("#next").ariaLabel = t("下一关 ›", "Next ›");
  $("#prev").onclick = () => select(level - 1);
  $("#next").onclick = () => select(level + 1);
  $("#bar").insertAdjacentHTML(
    "afterend",
    '<div id="clockTrack" aria-hidden="true"></div>',
  );
  $("#hint").onclick = hint;
  names.forEach((name, i) => {
    let b = document.createElement("button");
    b.title = b.ariaLabel = name;
    b.style.backgroundImage = "url(/spark/t" + (i + 1) + ".webp)";
    b.innerHTML = "<span>" + fmt(i) + "</span>";
    b.onclick = () => select(i);
    $("nav").append(b);
  });
  pics.forEach((p) => (p.onclick = tap));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
  });
  setInterval(tick, 80);
  const code = params.get("p");
  $("#lang").href += location.search;
  if (/^[0-5]-\d{1,10}$/.test(code)) {
    const [i, s] = code.split("-").map(Number);
    select(i);
    $("#lang").search = "?p=" + code;
    const normal = img.onload,
      photo = img;
    photo.onload = () => {
      normal();
      if (photo === img) $("#controls").firstChild.onclick = () => start(s);
    };
  } else select(Math.max(0, Math.min(5, Number(params.get("scene")) | 0)));
  event("game_ready");
}
if (preview) {
  document.body.innerHTML =
    '<img style="position:fixed;inset:0;width:100%;height:100%;object-fit:cover" src="/spark/1.webp">';
} else init();
function personality() {
  const n = found.length,
    i = [2, 4, 6, 8, 9, 10].findIndex((k) => n <= k);
  const name =
    ["🌙", "🍃", "🔮", "🦊", "🦉", "👁️"][i] +
    " " +
    t(
      [
        "浪漫造梦者",
        "随性探索家",
        "直觉捕手",
        "敏锐观察者",
        "隐藏侦探",
        "全景洞察者",
      ],
      [
        "Romantic Dreamer",
        "Free Explorer",
        "Intuition Catcher",
        "Keen Observer",
        "Secret Detective",
        "Panoramic Visionary",
      ],
    )[i];
  const desc = t(
    [
      "你更容易被整个世界的氛围打动。",
      "你有自己的节奏，不容易被干扰。",
      "你总能察觉别人忽略的细节。",
      "你对周围的变化有超强感知力。",
      "很多事情，你看破却不说破。",
      "再微小的变化也逃不过你的眼睛。",
    ],
    [
      "You feel the mood of a whole scene.",
      "You keep your own rhythm amid distractions.",
      "You notice details others pass by.",
      "You sense even subtle shifts around you.",
      "You see more than you let on.",
      "Even the smallest changes catch your eye.",
    ],
  )[i];
  const first = found[0];
  let trait = t(
    "你给自己留了一段看风景的时间。",
    "You took a moment to take in the view.",
  );
  if (first) {
    const kind = t(
      [
        "共情型 · 你先注意到小动物",
        "情绪洞察型 · 你先注意到人物",
        "逻辑分析型 · 你先留意物件",
        "浪漫感知型 · 光影最吸引你",
        "隐藏细节控 · 你偏爱画面边缘",
      ],
      [
        "Empath · You noticed animals first",
        "Emotion reader · You spotted people first",
        "Analyst · You noticed objects first",
        "Romantic · You noticed the light first",
        "Detail seeker · You explored the edges",
      ],
    )[first.type];
    const route =
      found.length < 2
        ? ""
        : Math.hypot(first.x - found[1].x, first.y - found[1].y) > 155
          ? t("，随后转向远处寻找线索", " and then scanned across the scene")
          : t("，随后在附近细看", " and then searched nearby");
    const tempo =
      first.time < 3500
        ? t("反应很快", "Quick off the mark")
        : first.time < 10000
          ? t("观察从容", "Steady focus")
          : t("耐心搜寻", "Patient search");
    trait =
      kind +
      route +
      t("。", ". ") +
      tempo +
      t("，首个发现用时 ", " · First find in ") +
      (first.time / 1000).toFixed(1) +
      "s";
  }
  return {
    name,
    desc,
    trait,
    score: (bonus ? 60 : 30) + t(" 秒挑战 · ", "s challenge · ") + n + " / 10",
  };
}
function best(i = level) {
  const n = Number(read("best" + i));
  return Number.isInteger(n) && n >= 0 && n <= 10 ? n : 0;
}
function finish() {
  phase = "done";
  report = personality();
  beep(980);
  if (!bonus) {
    const previous = best();
    if (read("best" + level) != null && found.length > previous)
      report.gain = found.length - previous;
    event("spark_complete");
    save("best" + level, Math.max(found.length, best()));
  }
  results();
}
function results() {
  phase = "done";
  document.body.classList.remove("reviewing");
  $("#compare")?.remove();
  const { name, desc, trait } = report;
  const first = found[0];
  const [note, pace] = trait.split(en ? ". " : "。");
  const [type, detail] = note.split(" · ");
  const glyph = name.slice(0, name.indexOf(" "));
  const title = name.slice(name.indexOf(" ") + 1);
  const seconds = first ? (first.time / 1000).toFixed(1) + "s" : "—";
  const stat = (label, value) =>
    `<div><dt>${label}</dt><dd>${value}</dd></div>`;
  dialog(
    `<article class="result ${theme ? "night" : ""}">
   <div class="cover" style="background-image:linear-gradient(0deg,#21150eda,transparent 72%),url('/spark/${level + 1}.webp')"><span>${fmt(level)} · ${names[level]}</span></div>
   <h2 id="personality"><span>${glyph}</span>${title}</h2>
   <p>${desc}</p>
   <dl>${stat((bonus ? 60 : 30) + t(" 秒挑战", "s challenge"), found.length + "<em> / 10</em>")}${stat(t("首次发现", "First find"), seconds)}${stat(report.gain ? t("新纪录 +", "New best +") + report.gain : t("30 秒最佳", "Best · 30s"), best() + "<em> / 10</em>")}</dl>
   <div class="insight">${first ? `<canvas width="144" height="144" aria-hidden="true"></canvas>` : ""}<div>${detail ? `<strong>${type} · ${pace.split(en ? " · " : "，")[0]}</strong>` : ""}${detail || type}${t("。", ".")}</div></div>
   </article>`,
    [
      [
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>' +
          t("保存分享卡", "Save card"),
        card,
        "primary",
      ],
      [t("复制挑战链接", "Copy link"), copy, "copy"],
      ...(found.length < 10 ? [[t("查看答案", "Answers"), review]] : []),
      ...(!bonus && found.length < 10 && !revealed
        ? [
            [
              t("加时 30 秒", "Extra 30s"),
              () => {
                bonus = true;
                remaining = 30000;
                resume();
              },
            ],
          ]
        : []),
      [t("再来一局", "Replay"), start],
      [t("下一关 ›", "Next ›"), () => select(level + 1)],
      [
        (theme ? "☀ " : "☾ ") + t("换卡面", "Style"),
        () => {
          theme = !theme;
          results();
        },
      ],
    ],
  );
  modal.setAttribute("aria-labelledby", "personality");
  if (first) {
    const ctx = modal.querySelector(".insight canvas").getContext("2d");
    const size = 168;
    ctx.drawImage(
      pics[first.side].querySelector("canvas"),
      Math.max(0, Math.min(1536 - size, first.x * 4 - size / 2)),
      Math.max(0, Math.min(1024 - size, first.y * 4 - size / 2)),
      size,
      size,
      0,
      0,
      144,
      144,
    );
  }
  const foot = document.createElement("div");
  foot.className = "disclaimer";
  foot.textContent = t("人格解读仅供娱乐", "Just for fun");
  const previewLink = document.createElement("a");
  previewLink.href = "#preview";
  previewLink.textContent = t("预览分享卡 ↗", "Preview card ↗");
  previewLink.onclick = (e) => {
    e.preventDefault();
    previewCard();
  };
  foot.append("   ·   ", previewLink);
  modal.lastChild.append(foot);
}
let revealed = false;
function review() {
  revealed = true;
  modal.close();
  phase = "review";
  document.body.classList.add("reviewing");
  document
    .querySelectorAll(".answer,.glow,.miss,#compare")
    .forEach((el) => el.remove());
  const missed = spots
    .filter((s) => !found.includes(s))
    .sort((a, b) => a.y - b.y);
  missed.forEach((s) => mark(s, "answer"));
  const panel = document.createElement("div");
  panel.id = "compare";
  panel.innerHTML = `<button aria-label="${t("上一处", "Previous difference")}">‹</button>
  <canvas width="256" height="192"></canvas>
  <div aria-live="polite"><span></span><b></b></div>
  <canvas width="256" height="192"></canvas>
  <button aria-label="${t("下一处", "Next difference")}">›</button>`;
  $("#pair").before(panel);
  let index = 0;
  const arrows = panel.querySelectorAll("button");
  const crops = panel.querySelectorAll("canvas");
  function focusSpot(i) {
    index = (i + missed.length) % missed.length;
    const { x, y } = missed[index];
    panel.querySelector("span").textContent = missed[index].label;
    panel.querySelector("b").textContent = index + 1 + " / " + missed.length;
    pics.forEach((p, side) => {
      p.querySelectorAll(".answer").forEach((el, j) =>
        el.classList.toggle("current", index === j),
      );
      const ctx = crops[side].getContext("2d");
      ctx.drawImage(
        p.querySelector("canvas"),
        Math.min(1280, Math.max(0, x * 4 - 128)),
        Math.min(832, Math.max(0, y * 4 - 96)),
        256,
        192,
        0,
        0,
        256,
        192,
      );
    });
  }
  arrows.forEach((button, i) => {
    button.disabled = missed.length === 1;
    button.onclick = () => focusSpot(index + (i ? 1 : -1));
  });
  pics.forEach((p) =>
    p
      .querySelectorAll(".answer")
      .forEach((el, j) => (el.onclick = () => focusSpot(j))),
  );
  focusSpot(0);
  buttons($("#controls"), [
    [t("返回报告", "Report"), results],
    [t("再来一局", "Replay"), start, "primary"],
  ]);
}
function url() {
  return location.origin + location.pathname + "?p=" + level + "-" + seed;
}
async function copy() {
  try {
    await navigator.clipboard.writeText(url());
    event("share");
    const btn = modal.querySelector(".copy");
    if (btn) btn.textContent = t("✓ 已复制", "✓ Copied");
  } catch {
    prompt(t("复制链接", "Copy link"), url());
  }
}
function previewCard() {
  const photo = new Image();
  photo.alt = report.name;
  photo.src = makeCard();
  const viewer = document.createElement("dialog");
  viewer.className = "poster";
  viewer.setAttribute("aria-label", t("分享卡预览", "Card preview"));
  const row = document.createElement("div");
  buttons(row, [
    [
      t("返回", "Back"),
      () => {
        viewer.close();
        viewer.remove();
      },
    ],
    [t("保存分享卡", "Save card"), () => download(photo.src), "primary"],
  ]);
  viewer.append(photo, row);
  document.body.append(viewer);
  viewer.onclose = () => viewer.remove();
  viewer.showModal();
}
function card() {
  download(makeCard());
}
function makeCard() {
  const c = document.createElement("canvas");
  c.width = 900;
  c.height = 1240;
  const ctx = c.getContext("2d");
  ctx.fillStyle = theme ? "#24243e" : "#fff6e4";
  ctx.fillRect(0, 0, 900, 1240);
  ctx.drawImage(img, 0, 0, 900, 600);
  ctx.fillStyle = theme ? "#fff5cd" : "#49322c";
  const line = (s, x, y, size, w) => {
    ctx.font = "bold " + size + "px system-ui";
    ctx.fillText(s, x, y, w);
  };
  const ink = ctx.fillStyle;
  const accent = theme ? "#ffbf89" : "#ae4729";
  const shade = ctx.createLinearGradient(0, 390, 0, 600);
  shade.addColorStop(0, "transparent");
  shade.addColorStop(1, "#251407be");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 390, 900, 210);
  ctx.fillStyle = "#fffaf1";
  line("BUBLAXY   ✦   " + $("h1").textContent, 48, 553, 28, 445);
  ctx.textAlign = "right";
  line(names[level], 852, 553, 28, 340);
  ctx.textAlign = "center";
  ctx.fillStyle = ink;
  line(report.name, 450, 696, 62, 814);
  line(report.desc, 450, 758, 32, 810);
  ctx.fillStyle = accent;
  line(report.score, 450, 829, 37, 810);
  for (let i = 0; i < 10; i++) {
    ctx.fillStyle = i < found.length ? accent : theme ? "#50506b" : "#e4d6be";
    ctx.beginPath();
    ctx.roundRect(204 + i * 50, 854, 42, 10, 5);
    ctx.fill();
  }
  ctx.fillStyle = ink;
  const [note, pace] = report.trait.split(en ? ". " : "。");
  line(note, 450, 923, 27, 815);
  if (pace) line(pace, 450, 965, 25, 790);
  ctx.textAlign = "left";
  ctx.fillStyle = theme ? "#3a3a56" : "#f6e7cb";
  ctx.fillRect(0, 1000, 900, 240);
  ctx.fillStyle = accent;
  line(t("你能找到几个？", "How many can you spot?"), 48, 1090, 40, 575);
  ctx.fillStyle = ink;
  line(
    t("扫码挑战同一幅图", "Scan to play the same puzzle"),
    48,
    1140,
    27,
    555,
  );
  line(url(), 48, 1190, 19, 555);
  const qr = qrcode(0, "M");
  qr.addData(url());
  qr.make();
  const n = qr.getModuleCount(),
    size = Math.floor(226 / (n + 8));
  ctx.fillStyle = "white";
  ctx.fillRect(644, 1007, 226, 226);
  ctx.fillStyle = "black";
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++)
      if (qr.isDark(y, x))
        ctx.fillRect(
          757 - Math.floor((n * size) / 2) + x * size,
          1120 - Math.floor((n * size) / 2) + y * size,
          size,
          size,
        );
  return c.toDataURL();
}
function download(src) {
  const a = document.createElement("a");
  a.download = "spark.png";
  a.href = src;
  a.click();
  event("spark_card");
}
