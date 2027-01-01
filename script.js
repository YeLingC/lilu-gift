const entrance = document.getElementById("entrance");
const gate = document.getElementById("gate");
const letterScene = document.getElementById("letterScene");
const bookScene = document.getElementById("bookScene");
const bookOpenScene = document.getElementById("bookOpenScene");
const act3Scene = document.getElementById("act3Scene");
const act4Scene = document.getElementById("act4Scene");
const act5Scene = document.getElementById("act5Scene");
const act4Video = document.getElementById("act4Video");
const act4Quote = document.getElementById("act4Quote");
const act4Title = document.getElementById("act4Title");
const act4Letter = document.getElementById("act4Letter");
const act4LetterText = document.getElementById("act4LetterText");
const act4LetterHint = document.getElementById("act4LetterHint");
const act4LetterPrev = document.getElementById("act4LetterPrev");
const act5Title = document.getElementById("act5Title");
const act5Letter = document.getElementById("act5Letter");
const act5LetterText = document.getElementById("act5LetterText");
const act5LetterHint = document.getElementById("act5LetterHint");
const act5LetterPrev = document.getElementById("act5LetterPrev");
const act5Fin = document.getElementById("act5Fin");
const bookWrap = document.getElementById("bookWrap");

const signButton = document.getElementById("signButton");
const confirmButton = document.getElementById("confirmButton");
const backButton = document.getElementById("backButton");
const passwordInput = document.getElementById("passwordInput");
const passwordHint = document.getElementById("passwordHint");

const envelope = document.getElementById("envelope");
const letterLines = document.querySelectorAll(".letter-line");
const nextLineButton = document.getElementById("nextLineButton");
const giftButton = document.getElementById("giftButton");
const character = document.getElementById("character");
const letterPaper = document.getElementById("letterPaper");
const signature = document.querySelector(".letter-footer > span");
const letterHeading = document.getElementById("letterHeading");

const bgm = document.getElementById("bgm");
const themeSong = document.getElementById("themeSong");
const musicBox = document.getElementById("musicBox");
const musicToggle = document.getElementById("musicToggle");
const musicVolume = document.getElementById("musicVolume");

let bgmStarted = false;
let bgmFadeTimer = 0;
let bgmCurrent = "act1";
let themeStarted = false;

const bgmTracks = {
  act1: "https://ghfast.top/https://raw.githubusercontent.com/YeLingC/lilu-gift/main/assets/audio/act1-bgm.m4a",
  act2: "https://ghfast.top/https://raw.githubusercontent.com/YeLingC/lilu-gift/main/assets/audio/act2-bgm.m4a",
  act3: "https://ghfast.top/https://raw.githubusercontent.com/YeLingC/lilu-gift/main/assets/audio/act3-bgm.m4a",
  act4: "https://ghfast.top/https://raw.githubusercontent.com/YeLingC/lilu-gift/main/assets/audio/act4-bgm.m4a",
  finale: "https://ghfast.top/https://raw.githubusercontent.com/YeLingC/lilu-gift/main/assets/audio/act4-end-bgm.m4a",
};

function bgmTargetVolume() {
  return Number(musicVolume.value) / 100;
}

function fadeBgmTo(target, ms) {
  clearInterval(bgmFadeTimer);
  const from = bgm.volume;
  const steps = Math.max(1, Math.round(ms / 50));
  let step = 0;

  bgmFadeTimer = setInterval(() => {
    step++;
    const t = Math.min(1, step / steps);
    bgm.volume = from + (target - from) * t;
    if (t >= 1) clearInterval(bgmFadeTimer);
  }, 50);
}

// 首帧首手势之后才能播放（浏览器限制）：在点「签收来信」时启动
function startBgm() {
  if (bgmStarted) return;
  bgmStarted = true;
  musicBox.classList.add("show");

  bgm.volume = 0;
  const playing = bgm.play();
  if (playing && playing.catch) {
    playing.catch(() => {
      bgmStarted = false;
    });
  }
  fadeBgmTo(bgmTargetVolume(), 1200);
}

// 换幕换曲：当前曲先淡出，换源后淡入新曲
function switchBgm(name, fadeOutMs = 900, fadeInMs = 1200) {
  if (!bgmTracks[name] || bgmCurrent === name) return;
  bgmCurrent = name;

  if (!bgmStarted) {
    bgmStarted = true;
    musicBox.classList.add("show");
    bgm.src = bgmTracks[name];
    bgm.volume = 0;
    const p = bgm.play();
    if (p && p.catch) p.catch(() => { bgmStarted = false; });
    fadeBgmTo(bgmTargetVolume(), fadeInMs);
    return;
  }

  fadeBgmTo(0, fadeOutMs);
  setTimeout(() => {
    bgm.pause();
    bgm.src = bgmTracks[name];
    bgm.load();
    bgm.volume = 0;
    const p = bgm.play();
    if (p && p.catch) p.catch(() => {});
    fadeBgmTo(bgmTargetVolume(), fadeInMs);
  }, fadeOutMs + 40);
}

// 主题曲高潮段：进第 13 页（12月20日）时换这首歌；离开或播完换回第二幕 BGM
function playThemeSong() {
  if (!themeSong) return;
  themeStarted = true;
  themeSong.muted = bgm.muted;
  themeSong.volume = Math.min(1, Math.max(0.4, bgmTargetVolume() + 0.35));
  themeSong.currentTime = 0;
  fadeBgmTo(0, 500);
  setTimeout(() => { if (themeStarted) bgm.pause(); }, 560);
  const p = themeSong.play();
  if (p && p.catch) p.catch(() => {});
}

function stopThemeSong() {
  if (!themeSong || !themeStarted) return;
  themeStarted = false;
  themeSong.pause();
  themeSong.currentTime = 0;
  if (bgmStarted) {
    const p = bgm.play();
    if (p && p.catch) p.catch(() => {});
    fadeBgmTo(bgmTargetVolume(), 800);
  }
}

themeSong.addEventListener("ended", () => {
  if (!themeStarted) return;
  themeStarted = false;
  if (bgmStarted) {
    const p = bgm.play();
    if (p && p.catch) p.catch(() => {});
    fadeBgmTo(bgmTargetVolume(), 900);
  }
});

musicToggle.addEventListener("click", (event) => {
  event.stopPropagation();
  if (!bgmStarted) {
    startBgm();
    return;
  }
  bgm.muted = !bgm.muted;
  musicToggle.classList.toggle("off", bgm.muted);
  if (themeSong) themeSong.muted = bgm.muted;
});

musicVolume.addEventListener("input", () => {
  if (!bgmStarted) return;
  bgm.volume = bgmTargetVolume();
  if (bgm.muted && Number(musicVolume.value) > 0) {
    bgm.muted = false;
    musicToggle.classList.remove("off");
  }
});

// 全站唯一的音效：Soft Crystal Touch（三个主按钮的点击音）
const sfxClick = new Audio("https://ghfast.top/https://raw.githubusercontent.com/YeLingC/lilu-gift/main/assets/sfx/button-click.wav");
sfxClick.preload = "auto";

function playClick(button) {
  if (button && button.disabled) return;
  try {
    sfxClick.pause();
    sfxClick.currentTime = 0;
    sfxClick.volume = 0.5;
    const p = sfxClick.play();
    if (p && p.catch) p.catch(() => {});
  } catch (e) {}
}

// 全站按钮音效：主按钮 + 文字按钮 + 翻页按钮 + 音乐开关
[signButton, confirmButton, giftButton, backButton, nextLineButton,
  document.getElementById("pagePrev"), document.getElementById("pageNext"), musicToggle].forEach((btn) => {
  btn.addEventListener("click", (event) => {
    if (event.target.closest("button") !== btn) return;
    playClick(btn);
  });
});

// 称呼与开场白拆成单字，逐字淡入
document.querySelectorAll(".letter-line--chars").forEach(line => {
  const text = line.textContent.trim();
  line.textContent = "";

  Array.from(text).forEach((char, index) => {
    const span = document.createElement("span");
    span.className = "ch";
    span.style.setProperty("--i", index);
    span.style.transitionDelay = (index * 35) + "ms";
    span.textContent = char === " " ? "\u00a0" : char;
    line.appendChild(span);
  });
});

let currentLine = 0;

function showScene(scene) {
  [entrance, gate, letterScene, bookScene, bookOpenScene, act3Scene, act4Scene, act5Scene].forEach(item => {
    item.classList.remove("active");
  });

  scene.classList.add("active");
}

// 点击签收：开信动画，然后切到口令页
let envelopeOpening = false;

signButton.addEventListener("click", () => {
  if (envelopeOpening) return;
  envelopeOpening = true;

  startBgm();

  entrance.classList.add("opening");
  envelope.classList.add("opening");
  signButton.disabled = true;

  setTimeout(() => {
    entrance.classList.remove("opening");
    envelope.classList.remove("opening");
    signButton.disabled = false;
    envelopeOpening = false;

    showScene(gate);
    passwordInput.focus();
  }, 950);
});

// 返回入口
backButton.addEventListener("click", () => {
  showScene(entrance);
  passwordHint.textContent = "";
  passwordHint.classList.remove("show");
  passwordInput.value = "";
  passwordInput.classList.remove("shake");
});

// 验证口令
function checkPassword() {
  const password = passwordInput.value.trim();
  // 两个都认：只写名字，或者名字 + RIRU。大小写、中间空格不挑。
  const accepted = ["理路", "理路RIRU"];

  if (!accepted.includes(password.replace(/\s+/g, "").toUpperCase())) {
    passwordHint.textContent = "似乎还不是正确的收件人姓名，再试试看？";
    passwordHint.classList.add("show");
    passwordInput.classList.remove("shake");
    passwordInput.offsetWidth;
    passwordInput.classList.add("shake");
    return;
  }

  passwordHint.textContent = "";
  passwordHint.classList.remove("show");
  passwordInput.classList.remove("shake");
  confirmButton.disabled = true;

  // 口令通过：面板先淡出，再进入信纸那一幕
  gate.classList.add("leaving");

  setTimeout(() => {
    gate.classList.remove("leaving");
    showScene(letterScene);
    startLetter();
    confirmButton.disabled = false;
  }, 480);
}

confirmButton.addEventListener("click", checkPassword);

passwordInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    checkPassword();
  }
});

passwordInput.addEventListener("animationend", () => {
  passwordInput.classList.remove("shake");
});

let letterTimer = null;
let letterReady = false;

// 开始阅读
function startLetter() {
  currentLine = 0;
  letterReady = false;
  clearTimeout(letterTimer);

  letterLines.forEach(line => {
    line.classList.remove("visible");
  });

  letterHeading.classList.remove("visible");
  character.classList.remove("visible");
  signature.classList.remove("visible");
  giftButton.classList.add("hidden");
  nextLineButton.classList.add("hidden");

  // 等这幕淡进来（sceneIn 1s）再让标题逐字，标题走完再放第一行，
  // 否则整段都叠在场景淡入里，看起来像直接出现的
  letterTimer = setTimeout(() => {
    letterHeading.classList.add("visible");
    letterTimer = setTimeout(() => {
      letterReady = true;
      nextLineButton.classList.remove("hidden");
      revealNextLine();
    }, 1150);
  }, 650);
}

// 显示下一段
function revealNextLine() {
  if (!letterReady) return;
  if (currentLine >= letterLines.length) return;

  letterLines[currentLine].classList.add("visible");

  currentLine++;

  if (currentLine >= letterLines.length) {
    nextLineButton.classList.add("hidden");
    // 最后一段读完后：落款写出、表情包先出，过一会儿再出「去看看礼物吧」
    signature.classList.add("visible");
    character.classList.add("visible");
    setTimeout(() => {
      giftButton.classList.remove("hidden");
    }, 900);
  }
}

nextLineButton.addEventListener("click", revealNextLine);

// 点信纸任意位置也能继续阅读（按钮自己处理点击，不重复触发）
letterPaper.addEventListener("click", event => {
  if (event.target.closest("button")) return;
  if (currentLine >= letterLines.length) return;
  revealNextLine();
});

// 「去看看礼物吧」：信纸淡出，进第二幕（回忆之书）
giftButton.addEventListener("click", () => {
  if (letterScene.classList.contains("leaving")) return;

  letterScene.classList.add("leaving");

  setTimeout(() => {
    letterScene.classList.remove("leaving");
    showScene(bookScene);
    switchBgm("act2");
  }, 650);
});

// 合上的书：点一下，翻开
bookWrap.addEventListener("click", () => {
  if (!bookScene.classList.contains("active")) return;
  clearMemTimer();
  currentBookPage = 0;
  renderBookPage();
  showScene(bookOpenScene);
});

// 第二幕 · 翻开的内页翻页：
// 打开先显示左页（第 1 页）；点一下书页滑到右页（第 2 页）；
// 之后不再滑动，只用「上一页 / 下一页」在右页里换内容。
const bookOpenWrap = document.getElementById("bookOpenWrap");
const pageFrames = [...document.querySelectorAll("#bookPageRight .page-frame")];
const pagePrev = document.getElementById("pagePrev");
const pageNext = document.getElementById("pageNext");
// 只取第 2 页（7/1→7/20→7/23 手账）的逐句元素；
// 不能写成 #bookPageRight [data-reveal]，会把第五阶段宣言页的 6 句也算进来，
// 导致 7 月 23 日之后还要多点 3 次「下一页」才翻到倒计时页。
const journalReveals = [...document.querySelectorAll('#bookPageRight .page-frame[data-page="2"] [data-reveal]')];
const journalSteps = journalReveals.reduce((m, el) => Math.max(m, Number(el.dataset.reveal) || 0), 0);
const countShots = [...document.querySelectorAll("#bookPageRight .count-shot")];
const memShots = [...document.querySelectorAll("#bookPageRight .mem-shot")];
const memFinale = document.querySelector("#bookPageRight .mem-finale");
const memStamp = document.querySelector("#bookPageRight .mem-stamp");
const memMax = memShots.length + 1;
const confessShots = [...document.querySelectorAll("#bookPageRight .confess-shot")];
const declLines = [...document.querySelectorAll("#bookPageRight .decl-line")];
let currentBookPage = 0;
let journalStep = 0;
let countStep = 0;
let confessStep = 0;
let memStep = 0;
let declStep = 0;
let memTimer = null;
const MEM_HOLD = [500, 500, 500, 500, 500];

function clearMemTimer() {
  if (memTimer) {
    clearTimeout(memTimer);
    memTimer = null;
  }
}

function scheduleMem() {
  clearMemTimer();
  if (currentBookPage !== 3 || memStep >= memShots.length) return;
  memTimer = setTimeout(() => {
    memTimer = null;
    if (currentBookPage !== 3 || memStep >= memShots.length) return;
    memStep += 1;
    renderBookPage();
    scheduleMem();
  }, MEM_HOLD[memStep] || 2600);
}

function renderJournal() {
  journalReveals.forEach(el => el.classList.toggle("shown", Number(el.dataset.reveal) <= journalStep));
}

function renderCount() {
  countShots.forEach((img, i) => img.classList.toggle("shown", i === countStep));
}

function renderConfess() {
  confessShots.forEach((img, i) => img.classList.toggle("shown", i === confessStep));
}

function renderDecl() {
  declLines.forEach(el => el.classList.toggle("shown", Number(el.dataset.reveal) <= declStep));
}

function renderMemories() {
  memShots.forEach((img, i) => img.classList.toggle("shown", memStep === i));
  if (memFinale) memFinale.classList.toggle("shown", memStep >= memShots.length);
  if (memStamp) memStamp.classList.toggle("shown", memStep > memShots.length);
}

function renderBookPage() {
  bookOpenWrap.classList.toggle("page-left", currentBookPage === 0);
  const rightIndex = Math.max(currentBookPage - 1, 0);
  pageFrames.forEach((frame, i) => frame.classList.toggle("active", i === rightIndex));
  pagePrev.disabled = currentBookPage === 0;
  const stepsLeft =
    (currentBookPage === 1 && journalStep < journalSteps) ||
    (currentBookPage === 2 && countStep < countShots.length - 1) ||
    (currentBookPage === 3 && memStep === memShots.length) ||
    (currentBookPage === 4 && confessStep < confessShots.length - 1) ||
    (currentBookPage === 11 && declStep < declLines.length);
  pageNext.disabled = currentBookPage >= pageFrames.length && !stepsLeft;
  renderJournal();
  renderCount();
  renderConfess();
  renderDecl();
  renderMemories();
}

function showBookPage(index) {
  clearMemTimer();
  currentBookPage = index;
  if (index === 1) journalStep = 0;
  if (index === 2) countStep = 0;
  if (index === 3) {
    memStep = 0;
    scheduleMem();
  }
  if (index === 4) confessStep = 0;
  if (index === 11) declStep = 1;
  if (index === 12) playThemeSong();
  else stopThemeSong();
  renderBookPage();
}

function advanceStep() {
  if (currentBookPage === 1 && journalStep < journalSteps) {
    journalStep += 1;
    renderBookPage();
    return true;
  }
  if (currentBookPage === 2 && countStep < countShots.length - 1) {
    countStep += 1;
    renderBookPage();
    return true;
  }
  if (currentBookPage === 3 && memStep === memShots.length) {
    memStep += 1;
    renderBookPage();
    return true;
  }
  if (currentBookPage === 4 && confessStep < confessShots.length - 1) {
    confessStep += 1;
    renderBookPage();
    return true;
  }
  if (currentBookPage === 11 && declStep < declLines.length) {
    declStep += 1;
    renderBookPage();
    return true;
  }
  return false;
}

bookOpenWrap.addEventListener("click", () => {
  if (!bookOpenScene.classList.contains("active")) return;
  if (currentBookPage === 0) {
    if (window.matchMedia("(max-width: 600px)").matches) {
      showBookPage(1);
      return;
    }
    currentBookPage = 1;
    renderBookPage();
    advanceStep();
    return;
  }
  // 第 7 页（伟大计划开始！）点整页 → 下一页（第 8 页，1、我们开始有序讨论）
  if (currentBookPage === 6) {
    showBookPage(7);
    return;
  }
  if (currentBookPage === 12) {
    playThemeSong();
    return;
  }
  advanceStep();
});

pagePrev.addEventListener("click", () => {
  if (currentBookPage === 0) return;
  showBookPage(currentBookPage - 1);
});

pageNext.addEventListener("click", () => {
  if (currentBookPage === 0) {
    showBookPage(1);
    return;
  }
  if (advanceStep()) return;
  if (currentBookPage < pageFrames.length) showBookPage(currentBookPage + 1);
});

// ===== 第三幕：地图舞台（行走 / 对话 / CG） =====
const act3Ling = document.getElementById("act3Ling");
const act3Lilu = document.getElementById("act3Lilu");
const act3Dialog = document.getElementById("act3Dialog");
const act3DialogName = document.getElementById("act3DialogName");
const act3DialogText = document.getElementById("act3DialogText");
const act3Portrait = document.getElementById("act3Portrait");
const act3PortraitImg = document.getElementById("act3PortraitImg");
const ACT3_PORTRAITS = {
  "夜灵": "https://ghfast.top/https://raw.githubusercontent.com/YeLingC/lilu-gift/main/assets/images/act3-ling-portrait.webp",
  "理路": "https://ghfast.top/https://raw.githubusercontent.com/YeLingC/lilu-gift/main/assets/images/act3-lilu-portrait.webp",
};
const act3Cg = document.getElementById("act3Cg");
const act3CgImg = document.getElementById("act3CgImg");
const act3Join = document.getElementById("act3Join");
const act3JoinText = document.getElementById("act3JoinText");
const act3Gallery = document.getElementById("act3Gallery");
const act3GalleryRoll = document.getElementById("act3GalleryRoll");
const act3GalleryTrack = document.getElementById("act3GalleryTrack");
const act3GalleryFinal = document.getElementById("act3GalleryFinal");
const act3Black = document.getElementById("act3Black");
const portalImg = document.querySelector(".portal-img");
const portalHint = document.querySelector(".portal-hint");
let act3Timers = [];

/* 地图原图 1321×1440，下面的坐标都按这张图说 */
const ACT3_MAP_W = 1321;
const ACT3_MAP_H = 1440;
const ACT3_START = [459, 670];
const ACT3_SPEED = 235; // 地图像素 / 秒
const ACT3_FOLLOW_GAP = 44;

const ACT3_SPOTS = {
  heaven: "426,329",
  gallery: "990,855",
  garden: "472,1314",
};

/* 主路：天使之庭 → 三岔口（[760,1015]）→ 花园；岔路通帐篷 */
const ACT3_ROAD_LINES = [
  [
    [426, 329], [437, 352], [455, 375], [478, 395], [495, 410], [516, 435],
    [558, 460], [598, 485], [625, 510], [630, 535], [607, 560], [570, 585],
    [532, 610], [490, 635], [460, 660], [459, 670], [456, 685], [482, 710],
    [523, 735], [559, 760], [575, 785], [584, 810], [576, 835], [562, 860],
    [560, 885], [570, 910], [604, 935], [646, 960], [695, 985], [735, 1005],
    [760, 1015],
  ],
  [
    [760, 1015], [790, 995], [830, 978], [872, 960], [893, 940], [915, 920],
    [938, 905], [958, 890], [990, 855],
  ],
  [
    [760, 1015], [784, 1035], [797, 1060], [820, 1085], [861, 1110], [888, 1135],
    [908, 1160], [898, 1185], [872, 1210], [842, 1235], [804, 1260], [770, 1285],
    [763, 1310], [742, 1322], [700, 1330], [660, 1335], [600, 1332], [545, 1320],
    [500, 1318], [472, 1314],
  ],
];

const act3Road = new Map();

ACT3_ROAD_LINES.forEach((line) => {
  for (let i = 0; i < line.length - 1; i += 1) {
    const a = line[i];
    const b = line[i + 1];
    const ka = a[0] + "," + a[1];
    const kb = b[0] + "," + b[1];
    const w = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (!act3Road.has(ka)) act3Road.set(ka, new Map());
    if (!act3Road.has(kb)) act3Road.set(kb, new Map());
    act3Road.get(ka).set(kb, w);
    act3Road.get(kb).set(ka, w);
  }
});

function act3FindPath(fromKey, toKey) {
  if (fromKey === toKey) return [];
  const dist = new Map();
  const prev = new Map();
  const done = new Set();
  dist.set(fromKey, 0);

  while (true) {
    let cur = null;
    let best = Infinity;
    act3Road.forEach((_, key) => {
      if (done.has(key)) return;
      const d = dist.has(key) ? dist.get(key) : Infinity;
      if (d < best) { best = d; cur = key; }
    });
    if (cur === null || cur === toKey) break;
    done.add(cur);
    const edges = act3Road.get(cur) || new Map();
    edges.forEach((w, nb) => {
      const nd = best + w;
      if (nd < (dist.has(nb) ? dist.get(nb) : Infinity)) {
        dist.set(nb, nd);
        prev.set(nb, cur);
      }
    });
  }

  const keys = [];
  let cur = toKey;
  let guard = 0;
  while (cur && guard < 500) {
    guard += 1;
    keys.push(cur);
    if (cur === fromKey) break;
    cur = prev.get(cur);
  }
  keys.reverse();
  return keys.map((k) => k.split(",").map(Number));
}

function act3Place(el, x, y) {
  el.style.left = ((x / ACT3_MAP_W) * 100).toFixed(3) + "%";
  el.style.top = ((y / ACT3_MAP_H) * 100).toFixed(3) + "%";
}

function act3PointOnPath(path, cum, d) {
  let j = 0;
  while (j < cum.length - 2 && cum[j + 1] < d) j += 1;
  const a = path[j];
  const b = path[j + 1];
  const len = cum[j + 1] - cum[j] || 1;
  const r = Math.max(0, Math.min(1, (d - cum[j]) / len));
  return {
    x: a[0] + (b[0] - a[0]) * r,
    y: a[1] + (b[1] - a[1]) * r,
  };
}

const act3State = {
  node: ACT3_START[0] + "," + ACT3_START[1],
  joined: false,
  visited: {},
  walking: false,
};

let act3WalkRaf = 0;

function act3StopWalk() {
  if (act3WalkRaf) cancelAnimationFrame(act3WalkRaf);
  act3WalkRaf = 0;
  act3Ling.classList.remove("walking");
  act3Lilu.classList.remove("walking");
  act3State.walking = false;
}

function act3WalkTo(spotKey, onArrive) {
  const destKey = ACT3_SPOTS[spotKey];
  if (!destKey) return;
  const path = act3FindPath(act3State.node, destKey);
  if (!path.length) { if (onArrive) onArrive(); return; }

  const cum = [0];
  for (let i = 0; i < path.length - 1; i += 1) {
    cum.push(cum[i] + Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]));
  }
  const total = cum[cum.length - 1];
  const startAt = performance.now();

  act3State.walking = true;
  act3Ling.classList.add("walking");
  if (act3State.joined) act3Lilu.classList.add("walking");

  const step = (now) => {
    const d = Math.min(total, ((now - startAt) / 1000) * ACT3_SPEED);
    const p = act3PointOnPath(path, cum, d);
    act3Place(act3Ling, p.x, p.y);
    if (act3State.joined) {
      const q = act3PointOnPath(path, cum, Math.max(0, d - ACT3_FOLLOW_GAP));
      act3Place(act3Lilu, q.x, q.y);
    }
    if (d >= total) {
      act3WalkRaf = 0;
      act3Ling.classList.remove("walking");
      act3Lilu.classList.remove("walking");
      act3State.walking = false;
      act3State.node = destKey;
      if (onArrive) onArrive();
      return;
    }
    act3WalkRaf = requestAnimationFrame(step);
  };
  act3WalkRaf = requestAnimationFrame(step);
}

/* —— 对话：每句点一次 —— */
let act3DialogLines = [];
let act3DialogIndex = 0;
let act3DialogActive = false;
let act3DialogDone = null;
let act3DialogUnlockAt = 0;
let act3IntroShown = false;
let act3DialogKeepCg = false;

function act3ShowCg(src, cine) {
  act3CgImg.src = src || "";
  if (src) act3Cg.style.setProperty("--cg", 'url("' + src + '")');
  if (cine) {
    /* 手机：先按 16:9 的 3 倍左右铺满竖屏，镜头从上往下走；桌面：在铺满的画面上再推近一些 */
    const w = act3Cg.clientWidth || window.innerWidth;
    const h = act3Cg.clientHeight || window.innerHeight;
    let k;
    let pan;
    if (window.matchMedia("(max-width: 600px)").matches) {
      const band = (w * 9) / 16;
      k = (h / band) * 1.38;
      pan = (band * k - h) / 2;
    } else {
      k = 1.5;
      pan = h * 0.16;
    }
    act3Cg.style.setProperty("--cine-k", k.toFixed(3));
    act3Cg.style.setProperty("--cine-pan", pan.toFixed(1) + "px");
  }
  act3Cg.classList.toggle("show", Boolean(src));
  act3Cg.classList.toggle("cine", Boolean(src) && Boolean(cine));
  act3Cg.setAttribute("aria-hidden", src ? "false" : "true");
}

function act3ShowDialogLine() {
  const line = act3DialogLines[act3DialogIndex];
  if (!line) return;
  act3DialogName.textContent = line.name || "";
  act3DialogText.textContent = line.text || "";
  act3ShowCg(line.cg || "");
  const pSrc = ACT3_PORTRAITS[line.name];
  if (pSrc) {
    act3PortraitImg.src = pSrc;
    act3PortraitImg.alt = line.name;
  }
  act3Portrait.classList.toggle("show", line.portrait !== false && Boolean(pSrc) && (!line.cg || line.portrait === true));
}

function act3StartDialog(lines, onDone, keepCg) {
  act3DialogLines = lines;
  act3DialogIndex = 0;
  act3DialogActive = true;
  act3DialogDone = onDone || null;
  act3DialogKeepCg = Boolean(keepCg);
  act3DialogUnlockAt = performance.now() + 200;
  act3Scene.classList.add("talking");
  act3Dialog.classList.add("show");
  act3Dialog.setAttribute("aria-hidden", "false");
  act3ShowDialogLine();
}

function act3CloseDialog() {
  act3DialogActive = false;
  act3DialogLines = [];
  act3DialogIndex = 0;
  act3Scene.classList.remove("talking");
  act3Dialog.classList.remove("show");
  act3Dialog.setAttribute("aria-hidden", "true");
  act3Portrait.classList.remove("show");
  if (!act3DialogKeepCg) act3ShowCg("");
  act3DialogKeepCg = false;
  const done = act3DialogDone;
  act3DialogDone = null;
  if (done) done();
}

function act3AdvanceDialog() {
  if (!act3DialogActive) return;
  if (performance.now() < act3DialogUnlockAt) return;
  act3DialogUnlockAt = performance.now() + 160;
  act3DialogIndex += 1;
  if (act3DialogIndex >= act3DialogLines.length) { act3CloseDialog(); return; }
  act3ShowDialogLine();
}

/* —— 「理路加入了队伍」横幅 —— */
let act3JoinOpen = false;
let act3JoinDone = null;

function act3ShowJoin(text, onDone) {
  act3JoinText.textContent = text;
  act3JoinOpen = true;
  act3JoinDone = onDone || null;
  act3Join.classList.add("show");
  act3Join.setAttribute("aria-hidden", "false");
  act3Scene.classList.add("talking");
}

function act3CloseJoin() {
  if (!act3JoinOpen) return;
  act3JoinOpen = false;
  act3Join.classList.remove("show");
  act3Join.setAttribute("aria-hidden", "true");
  act3Scene.classList.remove("talking");
  const done = act3JoinDone;
  act3JoinDone = null;
  if (done) done();
}

/* —— 只看 CG 的浏览（站点 CG） —— */
let act3CgOpen = false;
let act3CgCloseHook = null;

function act3OpenCg(src, onClose, cine) {
  act3CgOpen = true;
  act3CgCloseHook = onClose || null;
  act3ShowCg(src, cine);
  act3Scene.classList.add("talking");
}

function act3CloseCg() {
  if (!act3CgOpen) return;
  act3CgOpen = false;
  act3Scene.classList.remove("talking");
  const hook = act3CgCloseHook;
  act3CgCloseHook = null;
  if (hook) hook(); else act3ShowCg("");
}

/* —— 表情收藏馆：4 号房间铺满 + 表情包横向滚动 —— */
let act3GalleryOpen = false;
let act3GalleryRaf = 0;
let act3GalleryTimers = [];

function act3OpenGallery() {
  act3GalleryOpen = true;
  act3Gallery.classList.add("show");
  act3Gallery.setAttribute("aria-hidden", "false");
  act3GalleryRoll.classList.remove("show");
  act3GalleryFinal.classList.remove("show");
  act3GalleryTrack.style.transform = "translate3d(0, -50%, 0)";
  act3Scene.classList.add("talking");
}

function act3CloseGallery() {
  if (!act3GalleryOpen) return;
  act3GalleryOpen = false;
  if (act3GalleryRaf) cancelAnimationFrame(act3GalleryRaf);
  act3GalleryRaf = 0;
  act3GalleryTimers.forEach(clearTimeout);
  act3GalleryTimers = [];
  act3Gallery.classList.remove("show");
  act3GalleryRoll.classList.remove("show");
  act3GalleryFinal.classList.remove("show");
  act3Gallery.setAttribute("aria-hidden", "true");
  act3GalleryTrack.style.transform = "translate3d(0, -50%, 0)";
  act3Scene.classList.remove("talking");
  act3CheckFinale();
}

function act3StartGalleryRoll() {
  if (!act3GalleryOpen) return;
  const vw = act3Gallery.clientWidth || window.innerWidth;
  const trackW = act3GalleryTrack.scrollWidth;
  const start = vw;
  const end = -trackW;
  const distance = start - end;
  const duration = Math.max(9000, Math.min(20000, (distance / 300) * 1000));

  act3GalleryRoll.classList.add("show");
  const t0 = performance.now();

  const step = () => {
    if (!act3GalleryOpen) return;
    const t = Math.min(1, (performance.now() - t0) / duration);
    const x = start + (end - start) * t;
    act3GalleryTrack.style.transform = `translate3d(${x.toFixed(1)}px, -50%, 0)`;
    if (t < 1) {
      act3GalleryRaf = requestAnimationFrame(step);
      return;
    }
    act3GalleryRaf = 0;
    act3GalleryRoll.classList.remove("show");
    act3GalleryFinal.classList.add("show");
    act3GalleryTimers.push(setTimeout(() => {
      if (!act3GalleryOpen) return;
      act3StartDialog([
        { name: "夜灵", text: "表情包，虽然有的有些瑕疵，不过......收工！" },
        { name: "夜灵", text: "下一站，出发~" },
      ], () => act3CloseGallery());
    }, 900));
  };

  act3GalleryRaf = requestAnimationFrame(step);
}

/* —— 开场对话（10 号 CG 之后） —— */
const ACT3_INTRO = [
  { name: "夜灵", text: "怎么样，木头？回忆看得差不多了吧？" },
  { name: "夜灵", text: "接下来轮到本小姐了！" },
  { name: "夜灵", text: "怎么样，本小姐漂亮吧~", cg: "https://ghfast.top/https://raw.githubusercontent.com/YeLingC/lilu-gift/main/assets/images/act3-cg-ling.webp" },
  { name: "夜灵", text: "哼哼哼~!别急，本小姐可是准备了不止这些东西。", cg: "https://ghfast.top/https://raw.githubusercontent.com/YeLingC/lilu-gift/main/assets/images/act3-cg-ling.webp" },
  { name: "夜灵", text: "走吧，带你去几个有意思的地方。", cg: "https://ghfast.top/https://raw.githubusercontent.com/YeLingC/lilu-gift/main/assets/images/act3-cg-ling.webp" },
];

function startAct3Intro() {
  if (act3IntroShown) return;
  act3IntroShown = true;
  act3StartDialog(ACT3_INTRO, () => {
    act3Scene.classList.add("map-ready");
  });
}

/* —— 三站 —— */
function act3UnlockLilu() {
  act3State.joined = true;
  act3Lilu.hidden = false;
  const here = act3State.node.split(",").map(Number);
  act3Place(act3Lilu, here[0] - 34, here[1] + 8);
}

/* —— 第三幕收尾：三站全触发之后的告别 —— */
let act3FinaleShown = false;
let act3FinalePending = false;

function act3MarkVisited(spotKey) {
  const btn = document.querySelector('.act3-spot[data-spot="' + spotKey + '"]');
  if (btn) btn.classList.add("visited");
}

function act3CheckFinale() {
  if (act3FinaleShown || act3FinalePending) return;
  if (!(act3State.visited.heaven && act3State.visited.gallery && act3State.visited.garden)) return;
  act3FinalePending = true;
  act3Timers.push(setTimeout(() => {
    act3FinalePending = false;
    if (act3FinaleShown) return;
    act3FinaleShown = true;
    act3StartDialog([
      { name: "夜灵", text: "好啦，三站都走完了！" },
      { name: "夜灵", text: "这次的旅行感觉如何？" },
      { name: "夜灵", text: "哼~，本小姐准备的礼物还不错吧？" },
      { name: "夜灵", text: "这次的旅行就暂时结束了，不过“我们”的旅途，才刚刚开始。" },
    ], act3FadeToBlack);
  }, 700));
}

function act3FadeToBlack() {
  act3Scene.classList.add("talking");
  act3Black.classList.add("show");
  act3Black.setAttribute("aria-hidden", "false");
  act3Timers.push(setTimeout(() => {
    act3StartDialog([
      { name: "夜灵", text: "不过……还有些话，本小姐想单独告诉你。" },
    ], enterAct4);
  }, 1600));
}

let act4Timers = [];

/* 第四幕第一阶段的独白：点一下，显示一段 */
const ACT4_LETTER = [
  "很漂亮吧，这些鸢尾花。",
  "没想到，一眨眼已经过去半年了。\n......\n......",
  "写之前明明有千言万语都抒写不尽，真到落笔的时候，反而大脑空空了呢......",
  "Em...那就从相遇的时候开始说吧。",
  "其实到现在我也说不清，7 月 20 日那个下午，风是什么味道。",
  "说起来，最初遇见你的时候，我就对你有着一点特别的好奇，\n也藏着一些小小的心思。",
  "所以我特意卡了一个RU和六的发音，想要偷偷成为你心里那个特殊的人。",
  "哼哼哼，没想到吧~在23号我就开始偷偷布局了。",
  "只是那时候的我，大概也没想到，这些心思最后居然真的能实现。",
  "现在回头想想，还真是有些不可思议呢。",
  "说起来，还有一件事。",
  "我很喜欢听《离岛之歌》。到今天为止，已经听过 500 次了。",
  "为什么这么喜欢呢？",
  "大概是因为，这是你唱给我听的歌吧。",
  "当然，我也很喜欢它的歌词。",
  "其实最开始的时候，我并没有抱太大的期待。只是抱着一种注定悲剧的心态，想着能走到哪里，就走到哪里。",
  "歌词里描绘的心境，和那时的我很像，很像。",
  "或许正因为如此，它才变得对我而言格外特别吧。",
  "Em...然后，就到了所谓的「合作蜜月期」了。",
  "那段时间其实挺开心的。一起做着喜欢的事情，有很多值得回味的瞬间。",
  "只是与此同时，心里那份越来越按捺不住的情感，也让我很难受。",
  "再然后，就是你帮我算的那次塔罗牌了。",
  "「别追你现在心仪的女孩，会被伤得体无完肤的意思，反正不太推荐。」",
  "现在回头想想，让暗恋对象帮我算自己和暗恋对象的结果，只能说……不愧是我。",
  "其实在找你算之前，我已经找别人算过，也自己算过了。",
  "结果嘛，居然都和你算出来的一样。",
  "这份小打击让我变得更加内耗，所以那个时候，很多事情也就这么拖了下来。",
  "不过，占卜的结果嘛——哈哈，我不听。",
  "而你，我亲爱的，就像个木头一样，在我眼里简直是死活撩不动。什么欲擒故纵，什么黄毛打法，什么小心机……能试的都试了，我真快没招了。",
  "不过，故事的发展，似乎并没有按照我预想的方向走下去。",
  "10月3日，意外的表白成功？",
  "说实话，直到现在回想起来，我都觉得有些恍然。",
  "啊？我有对象了？",
  "原本以为还要继续和这块木头斗智斗勇，结果事情居然就这么发生了。",
  "而到了10月15日，和木头你的一番交流，我才后知后觉地意识到：",
  "等等……",
  "啊？我这是真追到了？",
  "不过，即使关系有了变化，我们之间的互动也并没有因此变得更多。比起之前的「合作蜜月期」，那时候反而少了不少。",
  "但仔细想想，好像也没什么奇怪的。",
  "毕竟，关系的变化并不意味着所有事情都会立刻变得不一样。",
  "只是从那以后，我心里似乎多了一份不太一样的期待。",
];
let act4LetterIndex = -1;
let act4LetterActive = false;
let act4FinaleStarted = false;

function act4ShowLetterLine() {
  const isLast = act4LetterIndex >= ACT4_LETTER.length - 1;
  act4LetterText.textContent = ACT4_LETTER[act4LetterIndex];
  act4LetterHint.textContent = isLast ? "落幕" : "点击继续";
  act4LetterHint.style.visibility = "visible";
  act4LetterPrev.disabled = act4LetterIndex <= 0;
}

function act4NextLetterLine() {
  if (!act4LetterActive) return;
  if (act4LetterIndex >= ACT4_LETTER.length - 1) {
    enterFinale();
    return;
  }
  act4LetterIndex += 1;
  act4ShowLetterLine();
}

function act4PrevLetterLine() {
  if (!act4LetterActive) return;
  if (act4LetterIndex <= 0) return;
  act4LetterIndex -= 1;
  act4ShowLetterLine();
}

function enterAct4() {
  act4Timers.forEach(clearTimeout);
  act4Timers = [];

  showScene(act4Scene);
  switchBgm("act4");

  act4Quote.classList.remove("show");
  act4Title.classList.remove("show");
  act4Letter.classList.remove("show");
  act4LetterActive = false;
  act4LetterIndex = -1;
  act4FinaleStarted = false;
  act5Reset();
  act4Scene.classList.remove("video-on");
  act4Video.pause();
  act4Video.currentTime = 0;

  act4Timers.push(setTimeout(() => act4Quote.classList.add("show"), 400));
  act4Timers.push(setTimeout(() => act4Quote.classList.remove("show"), 2800));
  act4Timers.push(setTimeout(() => act4Title.classList.add("show"), 3300));
  act4Timers.push(setTimeout(() => act4Title.classList.remove("show"), 5600));
  act4Timers.push(setTimeout(() => {
    act4Scene.classList.add("video-on");
    const p = act4Video.play();
    if (p && p.catch) p.catch(() => {});
  }, 6100));
  act4Timers.push(setTimeout(() => {
    act4LetterActive = true;
    act4LetterIndex = 0;
    act4ShowLetterLine();
    act4Letter.classList.add("show");
  }, 7800));
}

act4Scene.addEventListener("click", () => {
  if (!act4Scene.classList.contains("active")) return;
  if (!act4LetterActive) return;
  act4NextLetterLine();
});

const ACT5_LINES = [
  "说了这么多，好像还是有些意犹未尽呢。",
  "不过，这次准备的礼物，大概就到这里啦。望你喜欢这份小小的心意。",
  "也希望以后，还能和你一起写下更多故事。",
  "元旦快乐！亲爱的~",
  "半周年快乐！亲爱的~",
  "你好，理路，我是夜灵。",
  "然后。",
  "初次见面，亲爱的，我是薛子阳。",
];
let act5Stage = "title";
let act5Index = -1;

function act5Reset() {
  act5Stage = "title";
  act5Index = -1;
  act5Title.classList.remove("show");
  act5Letter.classList.remove("show");
  act5Fin.classList.remove("show");
  act5Scene.classList.remove("curtain-closed");
}

function act5ShowLine() {
  const isLast = act5Index >= ACT5_LINES.length - 1;
  act5LetterText.textContent = ACT5_LINES[act5Index];
  act5LetterHint.textContent = isLast ? "落幕" : "点击继续";
  act5LetterHint.style.visibility = "visible";
  act5LetterPrev.disabled = act5Index <= 0;
  act5Letter.classList.add("show");
}

function act5StartCurtain() {
  if (act5Stage !== "line") return;
  act5Stage = "curtain";
  act5Letter.classList.remove("show");
  act5Scene.classList.add("curtain-closed");
  setTimeout(() => {
    act5Stage = "fin";
    act5Fin.classList.add("show");
  }, 1900);
}

act5Scene.addEventListener("click", () => {
  if (!act5Scene.classList.contains("active")) return;
  if (act5Stage === "title") {
    act5Title.classList.remove("show");
    act5Stage = "line";
    act5Index = 0;
    act5ShowLine();
    return;
  }
  if (act5Stage !== "line") return;
  if (act5Index < ACT5_LINES.length - 1) {
    act5Index += 1;
    act5ShowLine();
  } else {
    act5StartCurtain();
  }
});

act5LetterPrev.addEventListener("click", (e) => {
  e.stopPropagation();
  if (act5Stage !== "line") return;
  if (act5Index <= 0) return;
  act5Index -= 1;
  act5ShowLine();
});

function enterFinale() {
  if (act4FinaleStarted) return;
  act4FinaleStarted = true;

  act4LetterActive = false;
  act4Letter.classList.remove("show");
  act4Scene.classList.remove("video-on");

  setTimeout(() => {
    act4Video.pause();
    act5Reset();
    showScene(act5Scene);
    switchBgm("finale");
    setTimeout(() => act5Title.classList.add("show"), 950);
  }, 1500);
}

act4LetterPrev.addEventListener("click", (e) => {
  e.stopPropagation();
  act4PrevLetterLine();
});

function act3Arrive(spotKey) {
  if (spotKey === "heaven") {
    if (act3State.visited.heaven) return;
    act3State.visited.heaven = true;
    act3MarkVisited("heaven");
    const heaven = "https://ghfast.top/https://raw.githubusercontent.com/YeLingC/lilu-gift/main/assets/images/act3-cg-heaven.webp";
    const liluCg = "https://ghfast.top/https://raw.githubusercontent.com/YeLingC/lilu-gift/main/assets/images/act3-cg-lilu.webp";
    act3StartDialog([
      { name: "夜灵", text: "第一站，天使之庭，到了！", cg: heaven },
      { name: "夜灵", text: "这可是本小姐特意准备的第一份礼物。", cg: heaven },
      { name: "理路", text: "这是……？", cg: heaven },
    ], () => {
      /* 不藏 CG，直接换成天使那张并放一次运镜 */
      act3OpenCg(liluCg, () => {
        act3ShowCg(liluCg);
        act3StartDialog([
          { name: "夜灵", text: "怎么样？喜欢吗？", cg: liluCg },
          { name: "夜灵", text: "快领取你的新形象吧~", cg: liluCg },
        ], () => {
          act3UnlockLilu();
          act3ShowJoin("理路加入了队伍", act3CheckFinale);
        });
      }, true);
    }, true);
    return;
  }
  if (spotKey === "garden") {
    if (act3State.visited.garden) return;
    act3State.visited.garden = true;
    act3MarkVisited("garden");
    const utataCg = "https://ghfast.top/https://raw.githubusercontent.com/YeLingC/lilu-gift/main/assets/images/act3-cg-utata.webp";
    act3StartDialog([
      { name: "夜灵", text: "嘘——" },
      { name: "夜灵", text: "稍微安静一点，快过来快过来。" },
      { name: "理路", text: "咦？她是谁？", cg: utataCg, portrait: true },
      { name: "夜灵", text: "她就是眠兎 うたた哦~", cg: utataCg },
      { name: "夜灵", text: "今天带你来认识一下她，不过......", cg: utataCg },
      { name: "理路", text: "睡得真安稳呢……", cg: utataCg, portrait: true },
      { name: "夜灵", text: "那我们就先不打扰她了……", cg: utataCg },
    ], act3CheckFinale);
    return;
  }
  if (spotKey === "gallery") {
    if (act3State.visited.gallery) return;
    act3State.visited.gallery = true;
    act3MarkVisited("gallery");
    act3OpenGallery();
    act3StartDialog([
      { name: "夜灵", text: "接下来这个可就有意思了。" },
      { name: "夜灵", text: "本小姐可是把一些有趣的东西收集起来了。" },
    ], act3StartGalleryRoll);
    return;
  }
}

function act3OnSpot(spotKey) {
  if (!act3State.joined && spotKey !== "heaven") {
    act3StartDialog([{ name: "夜灵", text: "先让理路加入队伍吧。" }]);
    return;
  }
  if (act3State.visited[spotKey]) {
    act3StartDialog([{ name: "夜灵", text: "这个礼物已经领过了，看看下一份礼物吧~" }]);
    return;
  }
  if (act3State.walking) return;
  act3WalkTo(spotKey, () => act3Arrive(spotKey));
}

document.querySelectorAll(".act3-spot").forEach((btn) => {
  btn.addEventListener("click", (event) => {
    event.stopPropagation();
    if (!act3Scene.classList.contains("active")) return;
    if (!act3Scene.classList.contains("map-ready")) return;
    if (act3DialogActive || act3CgOpen || act3State.walking || act3GalleryOpen) return;
    if (act3FinalePending || act3FinaleShown) return;
    act3OnSpot(btn.dataset.spot);
  });
});

act3Scene.addEventListener("click", () => {
  if (!act3Scene.classList.contains("active")) return;
  if (act3DialogActive) { act3AdvanceDialog(); return; }
  if (act3CgOpen) { act3CloseCg(); return; }
  if (act3JoinOpen) act3CloseJoin();
});

function act3Reset() {
  act3StopWalk();
  act3State.node = ACT3_START[0] + "," + ACT3_START[1];
  act3State.joined = false;
  act3State.visited = {};
  act3IntroShown = false;
  act3DialogActive = false;
  act3DialogDone = null;
  act3DialogLines = [];
  act3CgOpen = false;
  act3CgCloseHook = null;
  act3DialogKeepCg = false;
  act3JoinOpen = false;
  act3JoinDone = null;
  act3Join.classList.remove("show");
  act3Join.setAttribute("aria-hidden", "true");
  act3FinaleShown = false;
  act3FinalePending = false;
  document.querySelectorAll(".act3-spot").forEach((btn) => btn.classList.remove("visited"));
  act3Black.classList.remove("show");
  act3Black.setAttribute("aria-hidden", "true");
  act3GalleryOpen = false;
  if (act3GalleryRaf) cancelAnimationFrame(act3GalleryRaf);
  act3GalleryRaf = 0;
  act3GalleryTimers.forEach(clearTimeout);
  act3GalleryTimers = [];
  act3Gallery.classList.remove("show");
  act3GalleryRoll.classList.remove("show");
  act3GalleryFinal.classList.remove("show");
  act3Gallery.setAttribute("aria-hidden", "true");
  act3GalleryTrack.style.transform = "translate3d(0, -50%, 0)";
  act3Lilu.hidden = true;
  act3Portrait.classList.remove("show");
  act3Dialog.classList.remove("show");
  act3Dialog.setAttribute("aria-hidden", "true");
  act3ShowCg("");
  act3Place(act3Ling, ACT3_START[0], ACT3_START[1]);
  act3Place(act3Lilu, ACT3_START[0] - 34, ACT3_START[1] + 8);
}

function enterAct3() {
  act3Timers.forEach(clearTimeout);
  act3Timers = [];

  act3Reset();
  showScene(act3Scene);
  switchBgm("act3");

  act3Scene.classList.remove("show-title", "hide-title", "opened", "map-live", "map-ready", "talking");
  void act3Scene.offsetWidth;

  act3Timers.push(setTimeout(() => act3Scene.classList.add("show-title"), 600));
  act3Timers.push(setTimeout(() => {
    act3Scene.classList.remove("show-title");
    act3Scene.classList.add("hide-title");
  }, 3400));
  act3Timers.push(setTimeout(() => act3Scene.classList.add("opened"), 4500));
  act3Timers.push(setTimeout(() => act3Scene.classList.add("map-live"), 6300));
  act3Timers.push(setTimeout(startAct3Intro, 8300));
}

[portalImg, portalHint].forEach((el) => {
  if (!el) return;
  el.addEventListener("click", (event) => {
    event.stopPropagation();
    enterAct3();
  });
});

renderBookPage();

// 入口与口令页：星尘
document.querySelectorAll(".stardust").forEach((box) => {
  const count = window.matchMedia("(max-width: 600px)").matches ? 84 : 46;
  const frag = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const star = document.createElement("i");
    const size = (Math.random() * 2.2 + 1).toFixed(2);

    star.style.left = (Math.random() * 100).toFixed(2) + "%";
    star.style.top = (Math.random() * 100).toFixed(2) + "%";
    star.style.width = size + "px";
    star.style.height = size + "px";
    star.style.setProperty("--dx", (Math.random() * 30 - 15).toFixed(1) + "px");
    star.style.setProperty("--o", (0.25 + Math.random() * 0.5).toFixed(2));
    star.style.setProperty("--dur", (16 + Math.random() * 18).toFixed(1) + "s");
    star.style.setProperty("--delay", (-Math.random() * 30).toFixed(1) + "s");

    frag.appendChild(star);
  }

  box.appendChild(frag);
});

// 入口：星尘随指针轻移（±8px）
let parallaxFrame = 0;

entrance.addEventListener("pointermove", (event) => {
  const rect = entrance.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;

  cancelAnimationFrame(parallaxFrame);
  parallaxFrame = requestAnimationFrame(() => {
    entrance.style.setProperty("--px", (x * 16).toFixed(1) + "px");
    entrance.style.setProperty("--py", (y * 16).toFixed(1) + "px");
  });
});

entrance.addEventListener("pointerleave", () => {
  entrance.style.setProperty("--px", "0px");
  entrance.style.setProperty("--py", "0px");
});
