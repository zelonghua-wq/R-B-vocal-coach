const STORE_KEY = "rnbVocalCoach.v1";
if (new URLSearchParams(location.search).has("fresh")) {
  localStorage.removeItem(STORE_KEY);
  history.replaceState(null, "", location.pathname);
}

const state = loadState();

const diagnosisItems = [
  ["pitch", "音准稳定", "长音是否漂、riff 慢速是否每个音都准。"],
  ["groove", "节奏律动", "是否能把歌词放在后半拍、切分和留白里。"],
  ["register", "声区切换", "胸声、混声、假声之间是否能轻松连接。"],
  ["tone", "音色控制", "气声、明亮、温暖、twang、belt 是否可切换。"],
  ["runs", "Riff / Run", "是否能慢速拆音，再逐步提速。"],
  ["style", "风格表达", "咬字、动态、即兴、ad-lib 是否服务情绪。"]
];

const logicMap = [
  ["声源", "声带闭合 + 气流效率", "R&B 需要可控的轻重闭合。先追求干净、轻松、可重复，不用喉咙硬顶。"],
  ["声道", "元音 + 共鸣形状", "同一个音高可以有不同颜色。通过元音窄宽、软腭、舌位和前置感改变音色。"],
  ["声区", "胸声 / 混声 / 假声", "R&B 常在说话感、混声、假声之间切换；切换要平滑，不靠挤压。"],
  ["音准", "耳朵先于喉咙", "转音不是肌肉乱跑，是大脑先听见音阶路径，身体再执行。"],
  ["律动", "切分 + 呼吸点 + 留白", "R&B 的味道来自节奏位置：有些字靠后，有些音留白，有些重音故意偏移。"],
  ["语汇", "Blues / Pentatonic / Gospel", "riff、run、ad-lib 来自可积累的旋律词汇，而不是每次即兴碰运气。"]
];

const phases = [
  {
    id: "foundation",
    name: "1 地基",
    goal: "建立不伤嗓的声带闭合、气流和音准。",
    tasks: [
      task("SOVT 半闭合热身", "foundation", 6, "用唇颤音、吸管音或轻哼做 5 度滑音。", "训练气流和声带闭合的平衡，降低挤压。", "声音轻、不断、喉咙不顶。", "如果漏气多，音量减半；如果挤，改成闭口哼。"),
      task("长音中心点", "pitch", 7, "选舒适音，唱 8 秒，听音头、音中、音尾是否漂。", "R&B 装饰前先要有稳定中心音。", "音头不冲、尾音不塌。", "尾音低：少放气；音头尖：先无声吸气再轻起。"),
      task("说话感五声音阶", "foundation", 7, "用 “yeah / no / baby” 唱 1-2-3-5-6-5-3-2-1。", "把唱歌连接到自然语音，避免假大空。", "像说话一样清楚，但有音高。", "太白：加一点连贯元音；太压：降低音量。")
    ]
  },
  {
    id: "groove",
    name: "2 律动",
    goal: "建立 R&B 的节奏位置和呼吸组织。",
    tasks: [
      task("歌词当鼓说", "groove", 6, "选一句歌词，只说不唱，把重音放在 2、4 拍和后半拍。", "R&B phrasing 先是节奏，再是旋律。", "不用旋律也有 groove。", "抢拍：先拍手打 2、4，再说词。"),
      task("切分呼吸点", "groove", 8, "同一句唱三遍：正拍、后半拍、加入一个停顿。", "训练 syncopation 和空间感。", "每次版本都稳，不乱赶。", "气不够：删一个装饰音，保留重音。"),
      task("慢速 12/8 摇摆", "groove", 8, "把一句旋律放进三连感里，保持轻微摇摆。", "很多 soul/R&B ballad 依赖 6/8、12/8 的内部律动。", "三连感均匀，字不挤。", "唱不稳：先用 da-da-da 说节奏。")
    ]
  },
  {
    id: "register",
    name: "3 声区",
    goal: "连接胸声、混声、假声和轻重音色。",
    tasks: [
      task("胸声到混声滑连", "register", 8, "用 “mum” 从舒适中音滑到高一点再回落。", "让 Mode 1 的说话感逐步变轻，不用喊。", "音色连贯，喉咙无硬顶。", "高处紧：改小声、改窄元音。"),
      task("假声落点", "register", 7, "用 “hoo” 轻唱 5-3-1，再接一句歌词。", "R&B 常用 falsetto 作为颜色，而不是逃避高音。", "假声清楚、气息不散。", "太虚：先闭口哼，再打开到 hoo。"),
      task("气声到清声", "tone", 8, "一句歌词先气声，再清声，再 50% 气声。", "训练 vocal texture 的可控比例。", "不是漏气失控，而是有意选择。", "嗓子干：减少气声比例，补水休息。")
    ]
  },
  {
    id: "runs",
    name: "4 转音",
    goal: "把 riff/run 拆成音高、节奏、元音和速度。",
    tasks: [
      task("三音 mordent", "runs", 6, "练 3-2-1、5-6-5、♭3-4-♭3，先 60 BPM。", "短装饰音是长 run 的基础积木。", "每个音听得见，不糊成一团。", "糊：只唱数字，不加歌词。"),
      task("五声音阶 run", "runs", 9, "唱 1-2-3-5-6-5-3-2-1，从慢到快。", "用 pentatonic 建立 R&B 常见旋律路径。", "提速后音准仍清楚。", "快了乱：回到 70% 速度，连续三次准再加速。"),
      task("歌词单音节 melisma", "runs", 8, "把一个词拉成 4-6 个音，保持同一个元音。", "melisma 是一个音节上的音高运动。", "元音稳定，节奏有方向。", "元音散：先用 ah，最后再换歌词。")
    ]
  },
  {
    id: "style",
    name: "5 歌曲",
    goal: "把技巧整合进歌曲表达和即兴。",
    tasks: [
      task("原句三层表达", "style", 8, "同一句唱三版：平直、带切分、加一个轻 run。", "技巧必须服务歌词，而不是盖住歌词。", "三版情绪不同但旋律清楚。", "太满：删掉一半装饰，只留最有效的。"),
      task("Call & Response", "style", 8, "主句后加一句短回应，可以是 yeah/no/oh。", "R&B 与 gospel/blues 都重视回应式即兴。", "回应像对话，不抢主句。", "回应太长：限制在 2 秒内。"),
      task("录音复盘", "style", 10, "录 30 秒，标出最稳一句和最需要修的一句。", "专业训练靠可复盘样本，而不是凭感觉。", "能说出具体问题。", "只说“不好听”不够，要定位音准/节奏/声区/音色。")
    ]
  }
];

const rubric = [
  ["pitch", "音准"],
  ["groove", "节奏"],
  ["ease", "轻松度"],
  ["tone", "音色"],
  ["style", "风格"]
];

const runPatterns = [
  ["1 · ♭3 · 4 · 5 · ♭7 · 5 · 4 · ♭3 · 1", "先唱 blues scale 数字，再把 ♭3 和 4 做轻滑音。"],
  ["5 · 6 · 5 · 3 · 2 · 1", "常见下行收句。慢速保证 6 不偏高，最后 1 要稳。"],
  ["1 · 2 · 3 · 5 · 6 · 5 · 3 · 2 · 1", "五声音阶 run。每次只加 5 BPM，不能跳级。"],
  ["3 · 2 · 1 · 6 · 5", "适合句尾小转音。先断开唱，再连成一个元音。"],
  ["♭7 · 1 · ♭3 · 4 · ♭3 · 1", "带蓝调色彩的上行再回落，注意 ♭3 不要唱成大三度。"]
];

const sources = [
  {
    title: "Berklee Online: R&B Vocals",
    point: "课程框架强调 R&B 的 phrasing、riffing、shouting、呼吸、音准、节奏 articulation、pentatonic/blues scale 与 vocal textures。",
    url: "https://online.berklee.edu/courses/r-b-vocals"
  },
  {
    title: "Berklee Online: Pop/R&B Improvisation",
    point: "把即兴拆成 song form、rhythmic phrasing、syncopation、registers、tone colors、gospel/blues/jazz/R&B 影响、melisma 实践。",
    url: "https://online.berklee.edu/courses/improvisation-techniques-for-singing-pop-and-rb"
  },
  {
    title: "NATS 声乐资料",
    point: "把发声理解为 vocal folds 与 vocal tract 的互动；registration 来自 phonation 和 resonance shape 的协作。",
    url: "https://www.nats.org/Music_Theater_-_Resources.html"
  },
  {
    title: "ASHA Voice Disorders",
    point: "训练必须包含 vocal hygiene、正常发声生理、误用风险；共鸣声训练目标是更清洁、低负担的声音输出。",
    url: "https://www.asha.org/practice-portal/clinical-topics/voice-disorders/"
  },
  {
    title: "Johns Hopkins Vocal Hygiene",
    point: "保护嗓音的基础包括补水、避免喊叫和长时间大声、避免耳语挤压、疲劳或嘶哑时休息，持续嘶哑需就医。",
    url: "https://www.hopkinsmedicine.org/-/media/entaa-care/documents/vocal-hygiene/vocal-hygiene-for-adults.pdf"
  }
];

let activePhase = state.settings.focus || "foundation";
let selectedTask;
let remaining = 0;
let timerId;
let mediaRecorder;
let mediaStream;
let chunks = [];
let latestAudioUrl = "";
let deferredInstallPrompt;

const $ = (selector) => document.querySelector(selector);

init();

function init() {
  $("#todayLabel").textContent = new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric", weekday: "long" }).format(new Date());
  $("#goalMinutes").value = String(state.settings.minutes);
  $("#goalFocus").value = state.settings.focus;
  renderDiagnosis();
  renderLogic();
  renderSources();
  renderRubric();
  renderPhaseTabs();
  setPhase(activePhase);
  renderStats();
  renderHistory();
  bindEvents();
}

function bindEvents() {
  document.querySelectorAll("[data-jump]").forEach((button) => {
    button.addEventListener("click", () => document.querySelector(`#${button.dataset.jump}`).scrollIntoView({ behavior: "smooth" }));
  });
  $("#openSettings").addEventListener("click", () => $("#settingsDialog").showModal());
  $("#saveSettings").addEventListener("click", saveSettings);
  $("#saveDiagnosis").addEventListener("click", saveDiagnosis);
  $("#startTimer").addEventListener("click", toggleTimer);
  $("#finishTask").addEventListener("click", finishTask);
  $("#ease").addEventListener("input", () => $("#easeOut").value = $("#ease").value);
  $("#recordToggle").addEventListener("click", toggleRecording);
  $("#saveRecording").addEventListener("click", saveRecording);
  $("#newRun").addEventListener("click", newRun);
  $("#exportData").addEventListener("click", exportData);
  $("#resetData").addEventListener("click", resetData);
  $("#installApp").addEventListener("click", installApp);
  $("#copyUrl").addEventListener("click", copyShareUrl);
  window.addEventListener("beforeinstallprompt", handleInstallPrompt);
  registerServiceWorker();
  updateShareUrl();
}

function task(name, area, minutes, exercise, principle, success, correction) {
  return { name, area, minutes, exercise, principle, success, correction };
}

function renderDiagnosis() {
  $("#diagnosisGrid").innerHTML = diagnosisItems.map(([id, name, desc]) => `
    <article class="diagnosis-card">
      <h3>${name}</h3>
      <p class="hint">${desc}</p>
      <label><span>当前水平</span><output id="${id}Out">${state.diagnosis[id] || 3}</output>/5</label>
      <input data-diagnosis="${id}" type="range" min="1" max="5" value="${state.diagnosis[id] || 3}">
    </article>
  `).join("");
  document.querySelectorAll("[data-diagnosis]").forEach((input) => {
    input.addEventListener("input", () => $(`#${input.dataset.diagnosis}Out`).value = input.value);
  });
}

function renderLogic() {
  $("#logicGrid").innerHTML = logicMap.map(([title, subtitle, text]) => `
    <article class="logic-card">
      <strong>${title} · ${subtitle}</strong>
      <p>${text}</p>
    </article>
  `).join("");
}

function renderSources() {
  $("#sourceGrid").innerHTML = sources.map((source) => `
    <article class="source-card">
      <h3>${source.title}</h3>
      <p>${source.point}</p>
      <a href="${source.url}" target="_blank" rel="noreferrer">查看来源</a>
    </article>
  `).join("");
}

function renderRubric() {
  $("#rubric").innerHTML = rubric.map(([id, label]) => `
    <div class="rubric-row">
      <label><span>${label}</span><output id="${id}RubricOut">3</output>/5</label>
      <input data-rubric="${id}" type="range" min="1" max="5" value="3">
    </div>
  `).join("");
  document.querySelectorAll("[data-rubric]").forEach((input) => {
    input.addEventListener("input", () => $(`#${input.dataset.rubric}RubricOut`).value = input.value);
  });
}

function renderPhaseTabs() {
  $("#phaseTabs").innerHTML = phases.map((phase) => `<button data-phase="${phase.id}">${phase.name}</button>`).join("");
  document.querySelectorAll("[data-phase]").forEach((button) => button.addEventListener("click", () => setPhase(button.dataset.phase)));
}

function setPhase(id) {
  activePhase = id;
  document.querySelectorAll("[data-phase]").forEach((button) => button.classList.toggle("active", button.dataset.phase === id));
  const phase = phases.find((item) => item.id === id);
  const done = new Set(state.sessions.filter((item) => item.date === todayKey()).map((item) => item.name));
  $("#practiceList").innerHTML = phase.tasks.map((item, index) => `
    <button class="practice-card ${done.has(item.name) ? "done" : ""}" data-task="${index}">
      <header>
        <div>
          <small>${phase.name} · ${areaName(item.area)}</small>
          <h3>${item.name}</h3>
        </div>
        <b>${item.minutes} 分钟</b>
      </header>
      <p>${item.exercise}</p>
    </button>
  `).join("");
  document.querySelectorAll("[data-task]").forEach((button) => {
    button.addEventListener("click", () => selectTask(phase.tasks[Number(button.dataset.task)], button));
  });
}

function selectTask(item, button) {
  selectedTask = item;
  remaining = item.minutes * 60;
  clearInterval(timerId);
  timerId = null;
  document.querySelectorAll(".practice-card").forEach((card) => card.classList.remove("selected"));
  button.classList.add("selected");
  $("#activeType").textContent = areaName(item.area);
  $("#activeName").textContent = item.name;
  $("#activePrinciple").textContent = `底层机制：${item.principle} 成功标准：${item.success}`;
  $("#correctionBox").textContent = `纠正：${item.correction}`;
  $("#startTimer").disabled = false;
  $("#finishTask").disabled = false;
  $("#startTimer").textContent = "开始";
  renderTimer();
}

function toggleTimer() {
  if (!selectedTask) return;
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
    $("#startTimer").textContent = "继续";
    return;
  }
  timerId = setInterval(() => {
    remaining = Math.max(0, remaining - 1);
    renderTimer();
    if (remaining === 0) finishTask();
  }, 1000);
  $("#startTimer").textContent = "暂停";
}

function renderTimer() {
  $("#timer").textContent = `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;
}

function finishTask() {
  if (!selectedTask) return;
  clearInterval(timerId);
  timerId = null;
  const spent = Math.max(1, selectedTask.minutes - Math.floor(remaining / 60));
  const ease = Number($("#ease").value);
  state.sessions.push({
    id: crypto.randomUUID(),
    date: todayKey(),
    ts: Date.now(),
    name: selectedTask.name,
    area: selectedTask.area,
    minutes: spent,
    ease
  });
  state.xp += spent * 4 + ease * 3;
  saveState();
  selectedTask = null;
  $("#startTimer").disabled = true;
  $("#finishTask").disabled = true;
  $("#activeName").textContent = "已记录，继续下一项";
  setPhase(activePhase);
  renderStats();
  renderHistory();
  updateCoachFeedback();
  toast("训练已记录");
}

function saveDiagnosis() {
  document.querySelectorAll("[data-diagnosis]").forEach((input) => {
    state.diagnosis[input.dataset.diagnosis] = Number(input.value);
  });
  state.xp += 10;
  saveState();
  renderStats();
  updateCoachFeedback();
  toast("诊断已保存");
}

async function toggleRecording() {
  if (mediaRecorder && mediaRecorder.state === "recording") {
    mediaRecorder.stop();
    $("#recordToggle").textContent = "开始录音";
    return;
  }
  try {
    mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    chunks = [];
    mediaRecorder = new MediaRecorder(mediaStream);
    mediaRecorder.ondataavailable = (event) => chunks.push(event.data);
    mediaRecorder.onstop = () => {
      const blob = new Blob(chunks, { type: "audio/webm" });
      latestAudioUrl = URL.createObjectURL(blob);
      $("#playback").src = latestAudioUrl;
      $("#playback").hidden = false;
      mediaStream.getTracks().forEach((track) => track.stop());
      toast("录音完成，请回听后评分");
    };
    mediaRecorder.start();
    $("#recordToggle").textContent = "停止录音";
  } catch {
    toast("浏览器没有获得麦克风权限");
  }
}

function saveRecording() {
  const scores = {};
  document.querySelectorAll("[data-rubric]").forEach((input) => scores[input.dataset.rubric] = Number(input.value));
  state.recordings.push({
    id: crypto.randomUUID(),
    date: todayKey(),
    ts: Date.now(),
    category: $("#recordCategory").value,
    note: $("#recordNote").value.trim(),
    scores
  });
  state.xp += 20;
  $("#recordNote").value = "";
  saveState();
  renderStats();
  renderHistory();
  updateCoachFeedback();
  toast("录音反馈已保存");
}

function updateCoachFeedback() {
  const weak = weakestArea();
  const advice = {
    pitch: "下一轮先练慢速音阶和长音中心点。不要直接练复杂 run，先保证每个目标音能被耳朵提前听见。",
    groove: "把歌词当节奏说 5 分钟，再唱。先练后半拍和留白，少加装饰音。",
    register: "先用小音量连接胸声、混声、假声。高音紧就窄元音、减音量，不要喊。",
    tone: "练气声到清声的比例控制。R&B 音色要能选择，不要一直漏气或一直硬。",
    runs: "把 run 拆成 3 音、5 音积木。连续三遍慢速准了，再加速。",
    style: "回到歌曲句子：每句只保留一个最有效的装饰，先让歌词和情绪成立。"
  };
  $("#coachFeedback").textContent = advice[weak] || advice.pitch;
}

function renderStats() {
  const level = Math.floor(state.xp / 100) + 1;
  const xp = state.xp % 100;
  $("#level").textContent = level;
  $("#xp").textContent = xp;
  $("#xpFill").style.width = `${xp}%`;
  $("#recordings").textContent = state.recordings.length;
  $("#streak").textContent = streakDays();
  $("#weakArea").textContent = areaName(weakestArea());
}

function renderHistory() {
  const rows = [
    ...state.sessions.map((item) => ({ ...item, type: "训练", label: `${item.name} · ${item.minutes} 分钟 · 轻松度 ${item.ease}/5` })),
    ...state.recordings.map((item) => ({ ...item, type: "录音", label: `${areaName(item.category)} · 平均 ${averageScore(item.scores)}/5` }))
  ].sort((a, b) => b.ts - a.ts).slice(0, 10);
  $("#history").innerHTML = rows.length ? rows.map((item) => `
    <div class="history-item">
      <span><b>${item.type}</b><br>${item.label}</span>
      <small>${item.date}</small>
    </div>
  `).join("") : "暂无记录。先做诊断或完成一项训练。";
}

function weakestArea() {
  const fromDiagnosis = Object.entries(state.diagnosis).sort((a, b) => a[1] - b[1])[0]?.[0];
  const recent = state.recordings.slice(-5);
  if (!recent.length) return fromDiagnosis || "pitch";
  const totals = {};
  const counts = {};
  recent.forEach((item) => {
    Object.entries(item.scores).forEach(([key, value]) => {
      totals[key] = (totals[key] || 0) + value;
      counts[key] = (counts[key] || 0) + 1;
    });
  });
  return Object.keys(totals).sort((a, b) => totals[a] / counts[a] - totals[b] / counts[b])[0] || fromDiagnosis || "pitch";
}

function averageScore(scores) {
  const values = Object.values(scores || {});
  return values.length ? (values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1) : "0.0";
}

function newRun() {
  const [pattern, method] = runPatterns[Math.floor(Math.random() * runPatterns.length)];
  $("#runPattern").textContent = pattern;
  $("#runMethod").textContent = method;
}

function saveSettings() {
  state.settings.minutes = Number($("#goalMinutes").value);
  state.settings.focus = $("#goalFocus").value;
  saveState();
  setPhase(state.settings.focus);
  toast("设置已保存");
}

function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `rnb-vocal-coach-${todayKey()}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function resetData() {
  if (!confirm("确定清空所有诊断、训练和录音反馈记录吗？")) return;
  localStorage.removeItem(STORE_KEY);
  Object.assign(state, defaultState());
  renderDiagnosis();
  setPhase(state.settings.focus);
  renderStats();
  renderHistory();
  updateCoachFeedback();
  toast("记录已清空");
}

function handleInstallPrompt(event) {
  event.preventDefault();
  deferredInstallPrompt = event;
  $("#installApp").hidden = false;
  $("#installState").textContent = "可一键安装";
}

async function installApp() {
  if (!deferredInstallPrompt) {
    toast("请用浏览器菜单添加到主屏幕");
    return;
  }
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  $("#installApp").hidden = true;
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    $("#installState").textContent = "当前浏览器不支持";
    return;
  }
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .then(() => $("#installState").textContent = navigator.onLine ? "已准备离线缓存" : "正在离线使用")
      .catch(() => $("#installState").textContent = "发布成网址后可安装");
  });
}

function updateShareUrl() {
  const shareUrl = $("#shareUrl");
  if (!shareUrl) return;
  if (location.protocol === "file:") {
    shareUrl.textContent = "请使用我提供的局域网或公网网址，不要用 file:/// 地址";
    return;
  }
  shareUrl.textContent = location.href;
}

async function copyShareUrl() {
  const text = $("#shareUrl").textContent;
  if (!text || text.includes("请使用") || text.includes("file:///")) {
    toast("这里还不是手机可访问的网址");
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
    toast("网址已复制");
  } catch {
    toast("复制失败，请手动选择网址");
  }
}

function areaName(id) {
  return ({
    foundation: "底层发声",
    pitch: "音准",
    groove: "节奏",
    register: "声区",
    tone: "音色",
    runs: "转音",
    style: "风格",
    song: "歌曲"
  })[id] || id;
}

function streakDays() {
  const days = new Set(state.sessions.map((item) => item.date));
  let count = 0;
  const cursor = new Date();
  while (days.has(formatDate(cursor))) {
    count++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

function todayKey() {
  return formatDate(new Date());
}

function formatDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function defaultState() {
  return {
    xp: 0,
    settings: { minutes: 35, focus: "foundation" },
    diagnosis: { pitch: 3, groove: 3, register: 3, tone: 3, runs: 3, style: 3 },
    sessions: [],
    recordings: []
  };
}

function loadState() {
  try {
    return { ...defaultState(), ...JSON.parse(localStorage.getItem(STORE_KEY) || "{}") };
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

function toast(message) {
  $("#toast").textContent = message;
  $("#toast").classList.add("show");
  setTimeout(() => $("#toast").classList.remove("show"), 2200);
}
