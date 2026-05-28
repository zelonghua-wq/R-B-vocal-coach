const STORE_KEY = "rnbVocalCoach.v1";
if (new URLSearchParams(location.search).has("fresh")) {
  localStorage.removeItem(STORE_KEY);
  history.replaceState(null, "", location.pathname);
}

const state = loadState();

const areaColors = {
  foundation: "#f06a8a",
  pitch: "#f4c76b",
  groove: "#7b61ff",
  register: "#79d7a2",
  tone: "#66d9ef",
  runs: "#ff9f6e",
  style: "#c084fc",
  song: "#a3e635"
};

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
      task("SOVT 半闭合热身", "foundation", 6, "用唇颤音、吸管音或轻哼做 5 度滑音。", "训练气流和声带闭合的平衡，降低挤压。", "声音轻、不断、喉咙不顶。", "如果漏气多，音量减半；如果挤，改成闭口哼。", "老师口令：先闭嘴轻哼 ng，像鼻腔前面有一点震动；再做低-中-低滑音。示范节奏：3 秒上滑，3 秒下滑，中间不断气。", ["30 秒：只做轻哼找震动", "2 分钟：ng 滑音 5 组", "2 分钟：唇颤音滑音 5 组", "1 分钟：回到轻哼，确认喉咙不累"]),
      task("长音中心点", "pitch", 7, "选舒适音，唱 8 秒，听音头、音中、音尾是否漂。", "R&B 装饰前先要有稳定中心音。", "音头不冲、尾音不塌。", "尾音低：少放气；音头尖：先无声吸气再轻起。", "老师口令：先在心里听到目标音，再用很小的音量唱 ma。音头像轻轻放上去，不要冲出来。示范：ma——保持 8 秒，最后 1 秒不要掉。", ["1 分钟：找舒适音，不追高", "3 分钟：每个长音 8 秒，休息 4 秒", "2 分钟：录一条回听音尾", "1 分钟：把最稳的一次再唱三遍"]),
      task("说话感五声音阶", "foundation", 7, "用 “yeah / no / baby” 唱 1-2-3-5-6-5-3-2-1。", "把唱歌连接到自然语音，避免假大空。", "像说话一样清楚，但有音高。", "太白：加一点连贯元音；太压：降低音量。", "老师口令：先像聊天一样说 yeah，再把它放到音阶上。不要做美声腔，保持 R&B 的亲近说话感。示范：yeah-yeah-yeah，重音轻放在 1 和 5。", ["1 分钟：说 yeah/no/baby", "2 分钟：只唱 1-2-3-5-6", "2 分钟：完整上下行", "2 分钟：换成一句歌词"])
    ]
  },
  {
    id: "groove",
    name: "2 律动",
    goal: "建立 R&B 的节奏位置和呼吸组织。",
    tasks: [
      task("歌词当鼓说", "groove", 6, "选一句歌词，只说不唱，把重音放在 2、4 拍和后半拍。", "R&B phrasing 先是节奏，再是旋律。", "不用旋律也有 groove。", "抢拍：先拍手打 2、4，再说词。", "老师口令：先不要唱。手打 2、4 拍，嘴巴像鼓一样说歌词。示范：把关键词稍微往后放半拍，形成 relaxed pocket。", ["1 分钟：只拍 2、4", "2 分钟：歌词按正拍说", "2 分钟：关键词后移半拍", "1 分钟：保持后移再轻声唱"]),
      task("切分呼吸点", "groove", 8, "同一句唱三遍：正拍、后半拍、加入一个停顿。", "训练 syncopation 和空间感。", "每次版本都稳，不乱赶。", "气不够：删一个装饰音，保留重音。", "老师口令：R&B 不是每个空都填满。示范一遍正拍，一遍把第二个词往后放，一遍在句尾前留半拍空白。", ["2 分钟：正拍版本", "2 分钟：后半拍版本", "2 分钟：加入停顿", "2 分钟：三版录音对比"]),
      task("慢速 12/8 摇摆", "groove", 8, "把一句旋律放进三连感里，保持轻微摇摆。", "很多 soul/R&B ballad 依赖 6/8、12/8 的内部律动。", "三连感均匀，字不挤。", "唱不稳：先用 da-da-da 说节奏。", "老师口令：心里数 one-trip-let, two-trip-let。不要唱直八分，像身体轻轻晃。示范：da-da-da 先说，再换歌词。", ["2 分钟：只说 da-da-da", "2 分钟：歌词跟三连说", "2 分钟：加旋律", "2 分钟：录一句检查是否变直"])
    ]
  },
  {
    id: "register",
    name: "3 声区",
    goal: "连接胸声、混声、假声和轻重音色。",
    tasks: [
      task("胸声到混声滑连", "register", 8, "用 “mum” 从舒适中音滑到高一点再回落。", "让 Mode 1 的说话感逐步变轻，不用喊。", "音色连贯，喉咙无硬顶。", "高处紧：改小声、改窄元音。", "老师口令：mum 像带一点哭腔的轻说话，不要越高越喊。示范：低处有说话感，高处自动变轻，回来仍然连贯。", ["2 分钟：低音 mum 找说话感", "2 分钟：三度滑音", "2 分钟：五度滑音", "2 分钟：把音量降到 60% 再做"]),
      task("假声落点", "register", 7, "用 “hoo” 轻唱 5-3-1，再接一句歌词。", "R&B 常用 falsetto 作为颜色，而不是逃避高音。", "假声清楚、气息不散。", "太虚：先闭口哼，再打开到 hoo。", "老师口令：hoo 像轻轻吹热气，但声线要集中。示范：hoo 5-3-1，最后落到歌词第一个字，不要突然断层。", ["1 分钟：闭口哼高位置", "2 分钟：hoo 5-3-1", "2 分钟：接一个歌词字", "2 分钟：清声和假声交替"]),
      task("气声到清声", "tone", 8, "一句歌词先气声，再清声，再 50% 气声。", "训练 vocal texture 的可控比例。", "不是漏气失控，而是有意选择。", "嗓子干：减少气声比例，补水休息。", "老师口令：气声不是塌掉，是有边缘的轻声。示范：第一遍 80% 气，第二遍清声，第三遍一半气一半清。", ["2 分钟：同一句气声", "2 分钟：同一句清声", "2 分钟：50% 混合", "2 分钟：回听哪版最像 R&B"])
    ]
  },
  {
    id: "runs",
    name: "4 转音",
    goal: "把 riff/run 拆成音高、节奏、元音和速度。",
    tasks: [
      task("三音 mordent", "runs", 6, "练 3-2-1、5-6-5、♭3-4-♭3，先 60 BPM。", "短装饰音是长 run 的基础积木。", "每个音听得见，不糊成一团。", "糊：只唱数字，不加歌词。", "老师口令：先像钢琴一样颗粒清楚，再逐渐连起来。示范：3-2-1 先断唱，再用 ah 连唱，最后放到 baby 的 ba 上。", ["2 分钟：数字断唱", "2 分钟：ah 连唱", "1 分钟：放到一个音节", "1 分钟：录音检查是否糊"]),
      task("五声音阶 run", "runs", 9, "唱 1-2-3-5-6-5-3-2-1，从慢到快。", "用 pentatonic 建立 R&B 常见旋律路径。", "提速后音准仍清楚。", "快了乱：回到 70% 速度，连续三次准再加速。", "老师口令：run 的速度来自路径熟，不来自硬甩喉咙。示范：60 BPM 唱准三遍，再到 70 BPM。每个音都要被听见。", ["2 分钟：60 BPM 数字", "2 分钟：70 BPM 数字", "2 分钟：ah 元音", "2 分钟：加歌词", "1 分钟：记录最高稳定速度"]),
      task("歌词单音节 melisma", "runs", 8, "把一个词拉成 4-6 个音，保持同一个元音。", "melisma 是一个音节上的音高运动。", "元音稳定，节奏有方向。", "元音散：先用 ah，最后再换歌词。", "老师口令：只允许一个元音，不要每个音都换嘴型。示范：love 的 o 上唱 1-2-3-2-1，嘴型保持。", ["2 分钟：只用 ah", "2 分钟：换成 love 的元音", "2 分钟：加节奏重音", "2 分钟：录音对比元音是否散"])
    ]
  },
  {
    id: "style",
    name: "5 歌曲",
    goal: "把技巧整合进歌曲表达和即兴。",
    tasks: [
      task("原句三层表达", "style", 8, "同一句唱三版：平直、带切分、加一个轻 run。", "技巧必须服务歌词，而不是盖住歌词。", "三版情绪不同但旋律清楚。", "太满：删掉一半装饰，只留最有效的。", "老师口令：先唱干净版本，再加律动，最后只加一个小装饰。示范重点：装饰必须强调歌词情绪。", ["2 分钟：平直版本", "2 分钟：切分版本", "2 分钟：一个轻 run", "2 分钟：选最有表达力的一版"]),
      task("Call & Response", "style", 8, "主句后加一句短回应，可以是 yeah/no/oh。", "R&B 与 gospel/blues 都重视回应式即兴。", "回应像对话，不抢主句。", "回应太长：限制在 2 秒内。", "老师口令：主句像提问，回应像心里的回答。示范：主句结束后留半拍，再用 yeah 或 oh 做 2 秒回应。", ["2 分钟：只唱主句", "2 分钟：说回应词", "2 分钟：唱回应旋律", "2 分钟：录主句+回应"]),
      task("录音复盘", "style", 10, "录 30 秒，标出最稳一句和最需要修的一句。", "专业训练靠可复盘样本，而不是凭感觉。", "能说出具体问题。", "只说“不好听”不够，要定位音准/节奏/声区/音色。", "老师口令：听录音时只判断三件事：准不准、稳不稳、有无 R&B 的 pocket。不要马上否定嗓音本身。", ["2 分钟：录 30 秒", "3 分钟：标出最稳一句", "3 分钟：标出最需要修的一句", "2 分钟：写下一条明天要改的点"])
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
  renderTrainingAnalytics();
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
  $("#statsTabs").addEventListener("click", switchStatsRange);
  $("#newRun").addEventListener("click", newRun);
  $("#exportData").addEventListener("click", exportData);
  $("#resetData").addEventListener("click", resetData);
  $("#installApp").addEventListener("click", installApp);
  $("#copyUrl").addEventListener("click", copyShareUrl);
  window.addEventListener("beforeinstallprompt", handleInstallPrompt);
  registerServiceWorker();
  updateShareUrl();
}

function task(name, area, minutes, exercise, principle, success, correction, demo, steps) {
  return { name, area, minutes, exercise, principle, success, correction, demo, steps };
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
  $("#demoBox").innerHTML = `
    <strong>带练示范</strong>
    <p>${item.demo}</p>
    <ol>${item.steps.map((step) => `<li>${step}</li>`).join("")}</ol>
  `;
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
  renderTrainingAnalytics();
  renderHistory();
  updateCoachFeedback();
  document.querySelector("#statistics").scrollIntoView({ behavior: "smooth", block: "start" });
  toast("训练已记录");
}

function saveDiagnosis() {
  document.querySelectorAll("[data-diagnosis]").forEach((input) => {
    state.diagnosis[input.dataset.diagnosis] = Number(input.value);
  });
  state.xp += 10;
  saveState();
  renderStats();
  renderTrainingAnalytics();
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
  renderTrainingAnalytics();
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

function switchStatsRange(event) {
  if (!event.target.matches("[data-stats-range]")) return;
  document.querySelectorAll("[data-stats-range]").forEach((button) => {
    button.classList.toggle("active", button === event.target);
  });
  renderTrainingAnalytics(event.target.dataset.statsRange);
}

function renderTrainingAnalytics(range = activeStatsRange()) {
  const sessions = sessionsInRange(range);
  const total = sessions.reduce((sum, item) => sum + item.minutes, 0);
  const byArea = groupMinutesByArea(sessions);
  const title = ({ day: "今日训练分布", week: "本周训练分布", month: "本月训练分布", all: "全部训练分布" })[range];
  $("#statsTitle").textContent = title;
  $("#rangeMinutes").textContent = total;
  renderPie(byArea, total);
  renderBars(range);
  renderStatsSummary(range, sessions, byArea, total);
}

function activeStatsRange() {
  return document.querySelector("[data-stats-range].active")?.dataset.statsRange || "day";
}

function sessionsInRange(range) {
  const now = new Date();
  const start = new Date(now);
  if (range === "day") {
    start.setHours(0, 0, 0, 0);
  } else if (range === "week") {
    const day = now.getDay() || 7;
    start.setDate(now.getDate() - day + 1);
    start.setHours(0, 0, 0, 0);
  } else if (range === "month") {
    start.setDate(1);
    start.setHours(0, 0, 0, 0);
  } else {
    return [...state.sessions];
  }
  return state.sessions.filter((item) => item.ts >= start.getTime());
}

function groupMinutesByArea(sessions) {
  return sessions.reduce((acc, item) => {
    acc[item.area] = (acc[item.area] || 0) + item.minutes;
    return acc;
  }, {});
}

function renderPie(byArea, total) {
  const entries = Object.entries(byArea).filter(([, minutes]) => minutes > 0);
  if (!entries.length) {
    $("#pieChart").style.background = "rgba(255,255,255,.08)";
    $("#chartLegend").innerHTML = "<span>暂无训练记录</span>";
    return;
  }
  let cursor = 0;
  const parts = entries.map(([area, minutes]) => {
    const start = cursor;
    const end = cursor + (minutes / total) * 100;
    cursor = end;
    return `${areaColors[area] || "#fff"} ${start}% ${end}%`;
  });
  $("#pieChart").style.background = `conic-gradient(${parts.join(", ")})`;
  $("#chartLegend").innerHTML = entries.map(([area, minutes]) => `
    <span><i style="background:${areaColors[area] || "#fff"}"></i>${areaName(area)} · ${minutes} 分钟</span>
  `).join("");
}

function renderBars(range) {
  const buckets = buildTimeBuckets(range);
  const max = Math.max(1, ...buckets.map((item) => item.minutes));
  $("#barChart").innerHTML = buckets.map((item) => `
    <div class="bar-item">
      <div class="bar-column" style="height:${Math.max(6, item.minutes / max * 130)}px"><span>${item.minutes}</span></div>
      <small>${item.label}</small>
    </div>
  `).join("");
}

function buildTimeBuckets(range) {
  const now = new Date();
  if (range === "day") {
    return Array.from({ length: 7 }, (_, index) => {
      const day = new Date(now);
      day.setDate(now.getDate() - (6 - index));
      return bucketForDate(day, `${day.getMonth() + 1}/${day.getDate()}`);
    });
  }
  if (range === "week") {
    const day = now.getDay() || 7;
    const monday = new Date(now);
    monday.setDate(now.getDate() - day + 1);
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + index);
      return bucketForDate(date, ["一", "二", "三", "四", "五", "六", "日"][index]);
    });
  }
  if (range === "month") {
    const weeks = [0, 1, 2, 3, 4].map((week) => ({ label: `第${week + 1}周`, minutes: 0 }));
    state.sessions.forEach((item) => {
      const date = new Date(item.ts);
      if (date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth()) {
        const weekIndex = Math.min(4, Math.floor((date.getDate() - 1) / 7));
        weeks[weekIndex].minutes += item.minutes;
      }
    });
    return weeks;
  }
  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1);
    return { date, label: `${date.getMonth() + 1}月`, minutes: 0 };
  });
  state.sessions.forEach((item) => {
    const date = new Date(item.ts);
    const bucket = months.find((month) => month.date.getFullYear() === date.getFullYear() && month.date.getMonth() === date.getMonth());
    if (bucket) bucket.minutes += item.minutes;
  });
  return months;
}

function bucketForDate(date, label) {
  const key = formatDate(date);
  const minutes = state.sessions.filter((item) => item.date === key).reduce((sum, item) => sum + item.minutes, 0);
  return { label, minutes };
}

function renderStatsSummary(range, sessions, byArea, total) {
  if (!sessions.length) {
    $("#statsSummary").innerHTML = "还没有这个周期的训练记录。完成一项训练后，这里会显示训练时长、重点分布和下一步建议。";
    return;
  }
  const topArea = Object.entries(byArea).sort((a, b) => b[1] - a[1])[0];
  const avgEase = (sessions.reduce((sum, item) => sum + item.ease, 0) / sessions.length).toFixed(1);
  const rangeLabel = ({ day: "今天", week: "本周", month: "本月", all: "累计" })[range];
  $("#statsSummary").innerHTML = `
    <p><b>${rangeLabel}总时长：</b>${total} 分钟</p>
    <p><b>训练次数：</b>${sessions.length} 次</p>
    <p><b>最多练习：</b>${areaName(topArea[0])} · ${topArea[1]} 分钟</p>
    <p><b>平均轻松度：</b>${avgEase}/5</p>
    <p><b>建议：</b>${nextStatsSuggestion(byArea, avgEase)}</p>
  `;
}

function nextStatsSuggestion(byArea, avgEase) {
  const areas = ["foundation", "pitch", "groove", "register", "tone", "runs", "style"];
  const least = areas.sort((a, b) => (byArea[a] || 0) - (byArea[b] || 0))[0];
  if (Number(avgEase) <= 2.4) return "轻松度偏低，下一次把音量、音高或速度降低，优先保证不挤不累。";
  return `下一次可以补一点「${areaName(least)}」，让 R&B 能力不要只偏向某一个模块。`;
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
  renderTrainingAnalytics();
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
