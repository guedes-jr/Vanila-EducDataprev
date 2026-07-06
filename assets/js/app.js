let appConfig = {};
let appSettings = {};
let planConfig = {};
let subjects = [];

const state = {
  mode: "study",
  subjectId: "",
  topicIndex: 0,
  view: "content",
  query: "",
  timer: 25 * 60,
  timerId: null
};

const els = {
  subjectList: document.querySelector("#subjectList"),
  topicList: document.querySelector("#topicList"),
  readerContent: document.querySelector("#readerContent"),
  emptyState: document.querySelector("#emptyState"),
  subjectTitle: document.querySelector("#subjectTitle"),
  activeSubject: document.querySelector("#activeSubject"),
  topicCount: document.querySelector("#topicCount"),
  completedCount: document.querySelector("#completedCount"),
  searchInput: document.querySelector("#searchInput"),
  markRead: document.querySelector("#markRead"),
  bookmarkButton: document.querySelector("#bookmarkButton"),
  timerDisplay: document.querySelector("#timerDisplay"),
  timerToggle: document.querySelector("#timerToggle"),
  timerReset: document.querySelector("#timerReset"),
  themeToggle: document.querySelector("#themeToggle"),
  menuToggle: document.querySelector("#menuToggle"),
  sidebar: document.querySelector(".sidebar"),
  studySection: document.querySelector("#studySection"),
  plannerSection: document.querySelector("#plannerSection"),
  planForm: document.querySelector("#planForm"),
  planDay: document.querySelector("#planDay"),
  planSubject: document.querySelector("#planSubject"),
  planType: document.querySelector("#planType"),
  planMinutes: document.querySelector("#planMinutes"),
  planGoal: document.querySelector("#planGoal"),
  planBoard: document.querySelector("#planBoard"),
  plannedMinutes: document.querySelector("#plannedMinutes"),
  completedSessions: document.querySelector("#completedSessions"),
  pendingSessions: document.querySelector("#pendingSessions"),
  loadStarterRoutine: document.querySelector("#loadStarterRoutine")
};

const storage = {
  done: readStore("dataprev.done", {}),
  bookmarks: readStore("dataprev.bookmarks", {}),
  studyPlan: readStore("dataprev.studyPlan", [])
};

applyTheme(localStorage.getItem("dataprev.theme") || getPreferredTheme());

function readStore(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function writeStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getStorageKey(name) {
  return appSettings.storageKeys?.[name] || `dataprev.${name}`;
}

function getPreferredTheme() {
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  const nextTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = nextTheme;
  if (!els.themeToggle) return;
  const isDark = nextTheme === "dark";
  els.themeToggle.setAttribute("aria-pressed", String(isDark));
  els.themeToggle.setAttribute("aria-label", isDark ? "Alternar para tema claro" : "Alternar para tema escuro");
}

function toggleTheme() {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem(getStorageKey("theme"), nextTheme);
  applyTheme(nextTheme);
}

async function init() {
  [appConfig, appSettings, planConfig] = await Promise.all([loadAppConfig(), loadAppSettings(), loadPlanConfig()]);
  storage.done = readStore(getStorageKey("done"), {});
  storage.bookmarks = readStore(getStorageKey("bookmarks"), {});
  storage.studyPlan = readStore(getStorageKey("studyPlan"), []);
  applyTheme(localStorage.getItem(getStorageKey("theme")) || localStorage.getItem("dataprev.theme") || getPreferredTheme());
  subjects = appConfig.subjects.map((subject) => ({ ...subject, raw: "", topics: [] }));
  state.subjectId = subjects[0]?.id || "";
  state.timer = getFocusSeconds();
  document.querySelector(".headline p").textContent = appConfig.profile || "Perfil 3 - Desenvolvimento de Software";
  els.subjectTitle.textContent = appConfig.title || "Preparacao Dataprev 2026";
  renderTimer();
  renderSubjects();
  renderPlanFormOptions();
  renderPlanner();
  await Promise.all(subjects.map(loadSubject));
  subjects.forEach((subject) => {
    subject.topics = splitTopics(subject.raw);
  });
  renderAll();
}

async function loadAppConfig() {
  const response = await fetch("./data/subjects.json");
  if (!response.ok) throw new Error("Nao foi possivel carregar data/subjects.json");
  return response.json();
}

async function loadAppSettings() {
  const response = await fetch("./data/settings.json");
  if (!response.ok) throw new Error("Nao foi possivel carregar data/settings.json");
  return response.json();
}

async function loadPlanConfig() {
  const response = await fetch("./data/study-plan.json");
  if (!response.ok) throw new Error("Nao foi possivel carregar data/study-plan.json");
  return response.json();
}

async function loadSubject(subject) {
  const response = await fetch(`./${subject.file}`);
  if (!response.ok) throw new Error(`Nao foi possivel carregar ${subject.file}`);
  subject.raw = await response.text();
}

function splitTopics(markdown) {
  const lines = markdown.split(/\r?\n/);
  const starts = [];
  lines.forEach((line, index) => {
    if (/^#\s+(?!DATAPREV 2026)/.test(line)) {
      starts.push({ line, index });
    }
  });

  if (!starts.length) {
    starts.push({ line: lines[0] || "# Conteudo", index: 0 });
  }

  return starts.map((start, idx) => {
    const end = starts[idx + 1]?.index ?? lines.length;
    const content = lines.slice(start.index, end).join("\n").trim();
    return {
      id: slug(start.line),
      title: cleanHeading(start.line),
      content,
      level: 1
    };
  });
}

function cleanHeading(line) {
  return line.replace(/^#+\s*/, "").trim();
}

function slug(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getSubject() {
  return subjects.find((subject) => subject.id === state.subjectId) || subjects[0];
}

function getTopic() {
  return getSubject().topics[state.topicIndex] || getSubject().topics[0];
}

function renderAll() {
  renderSubjects();
  renderTopics();
  renderReader();
  renderMetrics();
  renderPlanner();
}

function renderMode() {
  const isPlanner = state.mode === "planner";
  els.studySection.hidden = isPlanner;
  els.plannerSection.hidden = !isPlanner;
  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.mode === state.mode);
  });
}

function renderSubjects() {
  els.subjectList.innerHTML = subjects.map((subject) => {
    const total = subject.topics.length || 0;
    const done = subject.topics.filter((topic) => isDone(subject.id, topic.id)).length;
    const percent = total ? Math.round((done / total) * 100) : 0;
    return `
      <button class="subject-button ${subject.id === state.subjectId ? "is-active" : ""}" data-subject="${subject.id}">
        <span class="subject-color" style="background:${subject.color}"></span>
        <span>
          <strong>${escapeHtml(subject.title)}</strong>
          <span>${total || "..."} topicos</span>
        </span>
        <span class="subject-progress">${percent}%</span>
      </button>
    `;
  }).join("");

  els.subjectList.querySelectorAll("[data-subject]").forEach((button) => {
    button.addEventListener("click", () => {
      state.subjectId = button.dataset.subject;
      state.topicIndex = 0;
      state.query = "";
      els.searchInput.value = "";
      els.sidebar.classList.remove("is-open");
      renderAll();
    });
  });
}

function renderTopics() {
  const subject = getSubject();
  const query = normalize(state.query);
  const topics = subject.topics
    .map((topic, index) => ({ topic, index }))
    .filter(({ topic }) => !query || normalize(topic.title + " " + topic.content).includes(query));

  els.topicList.innerHTML = topics.map(({ topic, index }) => `
    <button class="topic-button ${index === state.topicIndex ? "is-active" : ""} ${isDone(subject.id, topic.id) ? "is-done" : ""}" data-topic="${index}">
      <strong>${escapeHtml(topic.title)}</strong>
      <small>${isDone(subject.id, topic.id) ? "feito" : `${index + 1}`}</small>
    </button>
  `).join("");

  els.emptyState.hidden = Boolean(topics.length);

  els.topicList.querySelectorAll("[data-topic]").forEach((button) => {
    button.addEventListener("click", () => {
      state.topicIndex = Number(button.dataset.topic);
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

function renderReader() {
  const topic = getTopic();
  const subject = getSubject();
  if (!topic) return;

  els.subjectTitle.textContent = topic.title;
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.view === state.view);
  });

  if (state.view === "review") {
    els.readerContent.innerHTML = renderReview(topic);
  } else if (state.view === "questions") {
    els.readerContent.innerHTML = renderQuestions(topic, subject);
  } else {
    els.readerContent.innerHTML = markdownToHtml(topic.content);
  }

  const saved = isBookmarked(subject.id, topic.id);
  els.bookmarkButton.classList.toggle("is-saved", saved);
  els.bookmarkButton.textContent = saved ? "Salvo" : "Salvar";
  els.bookmarkButton.setAttribute("aria-pressed", String(saved));
}

function renderReview(topic) {
  const sections = topic.content
    .split(/\n(?=##\s+)/)
    .slice(1, 7)
    .map((section) => {
      const [heading, ...body] = section.split(/\r?\n/);
      const summary = body
        .join(" ")
        .replace(/[#*_`>-]/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 360);
      return `<div class="review-item"><strong>${escapeHtml(cleanHeading(heading))}</strong><p>${escapeHtml(summary)}${summary.length === 360 ? "..." : ""}</p></div>`;
    });

  return `
    <h1>Revisao ativa</h1>
    <p>Use estes blocos para lembrar a ideia central antes de reler o topico inteiro.</p>
    <div class="review-grid">${sections.join("") || "<p>Este topico ainda nao tem subtitulos suficientes para gerar uma revisao automatica.</p>"}</div>
  `;
}

function renderQuestions(topic, subject) {
  const questionSections = subject.raw.match(/## Quest[aã]o[\s\S]*?(?=\n## Quest[aã]o|\n# |\s*$)/g) || [];
  const related = questionSections.filter((item) => normalize(item).includes(normalize(topic.title.split(". ").pop() || topic.title)));
  const picked = (related.length ? related : questionSections).slice(0, 5);

  if (!picked.length) {
    return `
      <h1>Questoes</h1>
      <p>Nao encontrei questoes comentadas nesta disciplina. Use o conteudo e a revisao para criar perguntas de recuperacao ativa.</p>
    `;
  }

  return `
    <h1>Questoes comentadas</h1>
    <p>Resolva mentalmente antes de conferir o comentario. A FGV costuma premiar leitura precisa e comparacao cuidadosa das alternativas.</p>
    ${picked.map((question) => `<div class="question-card">${markdownToHtml(question)}</div>`).join("")}
  `;
}

function renderMetrics() {
  const subject = getSubject();
  const totalDone = subjects.reduce((sum, current) => {
    return sum + current.topics.filter((topic) => isDone(current.id, topic.id)).length;
  }, 0);

  els.activeSubject.textContent = subject.title;
  els.topicCount.textContent = subject.topics.length;
  els.completedCount.textContent = totalDone;
  els.markRead.textContent = isDone(subject.id, getTopic()?.id) ? "Reabrir" : "Concluir";
}

function renderPlanFormOptions() {
  els.planDay.innerHTML = (planConfig.days || []).map((day) => `<option value="${escapeHtml(day)}">${escapeHtml(day)}</option>`).join("");
  els.planSubject.innerHTML = subjects.map((subject) => `<option value="${escapeHtml(subject.id)}">${escapeHtml(subject.title)}</option>`).join("");
  els.planType.innerHTML = (planConfig.activityTypes || []).map((type) => `<option value="${escapeHtml(type)}">${escapeHtml(type)}</option>`).join("");
}

function renderPlanner() {
  const plan = storage.studyPlan;
  const planned = plan.reduce((sum, item) => sum + Number(item.minutes || 0), 0);
  const completed = plan.filter((item) => item.done).length;
  const pending = plan.length - completed;

  els.plannedMinutes.textContent = formatHours(planned);
  els.completedSessions.textContent = completed;
  els.pendingSessions.textContent = pending;

  els.planBoard.innerHTML = (planConfig.days || []).map((day) => {
    const items = plan.filter((item) => item.day === day);
    return `
      <section class="day-column">
        <div class="day-heading">
          <h3>${escapeHtml(day)}</h3>
          <span>${formatHours(items.reduce((sum, item) => sum + Number(item.minutes || 0), 0))}</span>
        </div>
        <div class="plan-list">
          ${items.length ? items.map(renderPlanItem).join("") : `<p class="plan-empty">Sem sessoes</p>`}
        </div>
      </section>
    `;
  }).join("");
}

function renderPlanItem(item) {
  const subject = subjects.find((entry) => entry.id === item.subjectId);
  const subjectTitle = subject?.title || item.subjectId;
  const subjectColor = subject?.color || "var(--accent)";
  return `
    <article class="plan-item ${item.done ? "is-done" : ""}">
      <label class="plan-check">
        <input type="checkbox" data-plan-action="toggle" data-plan-id="${escapeHtml(item.id)}" ${item.done ? "checked" : ""}>
        <span></span>
      </label>
      <div class="plan-item-body">
        <strong><i style="background:${subjectColor}"></i>${escapeHtml(subjectTitle)}</strong>
        <p>${escapeHtml(item.goal)}</p>
        <small>${escapeHtml(item.type)} · ${Number(item.minutes || 0)} min</small>
      </div>
      <button class="plan-delete" type="button" data-plan-action="delete" data-plan-id="${escapeHtml(item.id)}" aria-label="Excluir sessao">×</button>
    </article>
  `;
}

function formatHours(minutes) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (!hours) return `${rest}min`;
  return rest ? `${hours}h${String(rest).padStart(2, "0")}` : `${hours}h`;
}

function saveStudyPlan() {
  writeStore(getStorageKey("studyPlan"), storage.studyPlan);
}

function addPlanItem(event) {
  event.preventDefault();
  const item = {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    day: els.planDay.value,
    subjectId: els.planSubject.value,
    type: els.planType.value,
    minutes: Number(els.planMinutes.value),
    goal: els.planGoal.value.trim(),
    done: false
  };
  if (!item.goal || !item.minutes) return;
  storage.studyPlan.push(item);
  saveStudyPlan();
  els.planForm.reset();
  els.planMinutes.value = 60;
  renderPlanner();
}

function loadStarterRoutine() {
  const existingIds = new Set(storage.studyPlan.map((item) => `${item.day}:${item.subjectId}:${item.type}:${item.goal}`));
  const starterItems = (planConfig.starterRoutine || [])
    .filter((item) => !existingIds.has(`${item.day}:${item.subjectId}:${item.type}:${item.goal}`))
    .map((item) => ({
      ...item,
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
      done: false
    }));
  storage.studyPlan.push(...starterItems);
  saveStudyPlan();
  renderPlanner();
}

function handlePlanBoardClick(event) {
  const actionTarget = event.target.closest("[data-plan-action]");
  if (!actionTarget) return;
  const id = actionTarget.dataset.planId;
  const item = storage.studyPlan.find((entry) => entry.id === id);
  if (!item) return;

  if (actionTarget.dataset.planAction === "toggle") {
    item.done = actionTarget.checked;
  }

  if (actionTarget.dataset.planAction === "delete") {
    storage.studyPlan = storage.studyPlan.filter((entry) => entry.id !== id);
  }

  saveStudyPlan();
  renderPlanner();
}

function markdownToHtml(markdown) {
  const lines = markdown.split(/\r?\n/);
  const html = [];
  let listType = null;
  let codeLines = null;
  let tableRows = null;

  const closeList = () => {
    if (listType) {
      html.push(`</${listType}>`);
      listType = null;
    }
  };

  const closeTable = () => {
    if (!tableRows) return;
    const rows = tableRows
      .filter((row) => !/^\|\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(row))
      .map((row, index) => {
        const cells = row.replace(/^\||\|$/g, "").split("|").map((cell) => inlineMarkdown(cell.trim()));
        const tag = index === 0 ? "th" : "td";
        return `<tr>${cells.map((cell) => `<${tag}>${cell}</${tag}>`).join("")}</tr>`;
      });
    html.push(`<div class="table-wrap"><table>${rows.join("")}</table></div>`);
    tableRows = null;
  };

  const closeCode = () => {
    if (!codeLines) return;
    html.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
    codeLines = null;
  };

  lines.forEach((rawLine) => {
    const line = rawLine.trim();

    if (/^```/.test(line)) {
      closeList();
      closeTable();
      if (codeLines) closeCode();
      else codeLines = [];
      return;
    }

    if (codeLines) {
      codeLines.push(rawLine);
      return;
    }

    if (!line) {
      closeList();
      closeTable();
      return;
    }

    if (/^\|.*\|$/.test(line)) {
      closeList();
      tableRows = tableRows || [];
      tableRows.push(line);
      return;
    }

    closeTable();

    if (/^---+$/.test(line)) {
      closeList();
      html.push("<hr>");
      return;
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      closeList();
      const level = Math.min(heading[1].length, 3);
      html.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`);
      return;
    }

    if (/^>\s+/.test(line)) {
      closeList();
      html.push(`<blockquote>${inlineMarkdown(line.replace(/^>\s+/, ""))}</blockquote>`);
      return;
    }

    const ordered = line.match(/^\d+\.\s+(.*)$/);
    const unordered = line.match(/^[-*]\s+(.*)$/);
    if (ordered || unordered) {
      const nextType = ordered ? "ol" : "ul";
      if (listType !== nextType) {
        closeList();
        listType = nextType;
        html.push(`<${listType}>`);
      }
      html.push(`<li>${inlineMarkdown((ordered || unordered)[1])}</li>`);
      return;
    }

    closeList();
    html.push(`<p>${inlineMarkdown(line)}</p>`);
  });

  closeList();
  closeTable();
  closeCode();
  return html.join("");
}

function inlineMarkdown(value) {
  return escapeHtml(value)
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function normalize(value) {
  return String(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function isDone(subjectId, topicId) {
  return Boolean(storage.done[`${subjectId}:${topicId}`]);
}

function isBookmarked(subjectId, topicId) {
  return Boolean(storage.bookmarks[`${subjectId}:${topicId}`]);
}

function toggleDone() {
  const subject = getSubject();
  const topic = getTopic();
  const key = `${subject.id}:${topic.id}`;
  storage.done[key] = !storage.done[key];
  if (!storage.done[key]) delete storage.done[key];
  writeStore(getStorageKey("done"), storage.done);
  renderAll();
}

function toggleBookmark() {
  const subject = getSubject();
  const topic = getTopic();
  const key = `${subject.id}:${topic.id}`;
  storage.bookmarks[key] = !storage.bookmarks[key];
  if (!storage.bookmarks[key]) delete storage.bookmarks[key];
  writeStore(getStorageKey("bookmarks"), storage.bookmarks);
  renderReader();
}

function tickTimer() {
  state.timer -= 1;
  if (state.timer <= 0) {
    clearInterval(state.timerId);
    state.timerId = null;
    state.timer = getFocusSeconds();
    els.timerToggle.textContent = "Iniciar";
  }
  renderTimer();
}

function getFocusSeconds() {
  return (Number(appSettings.defaultFocusMinutes) || 25) * 60;
}

function renderTimer() {
  const minutes = String(Math.floor(state.timer / 60)).padStart(2, "0");
  const seconds = String(state.timer % 60).padStart(2, "0");
  els.timerDisplay.textContent = `${minutes}:${seconds}`;
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    state.view = tab.dataset.view;
    renderReader();
  });
});

document.querySelectorAll("[data-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    state.mode = button.dataset.mode;
    renderMode();
  });
});

els.searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderTopics();
});

els.markRead.addEventListener("click", toggleDone);
els.bookmarkButton.addEventListener("click", toggleBookmark);
els.themeToggle.addEventListener("click", toggleTheme);
els.menuToggle.addEventListener("click", () => els.sidebar.classList.toggle("is-open"));
els.planForm.addEventListener("submit", addPlanItem);
els.loadStarterRoutine.addEventListener("click", loadStarterRoutine);
els.planBoard.addEventListener("click", handlePlanBoardClick);

els.timerToggle.addEventListener("click", () => {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
    els.timerToggle.textContent = "Iniciar";
  } else {
    state.timerId = setInterval(tickTimer, 1000);
    els.timerToggle.textContent = "Pausar";
  }
});

els.timerReset.addEventListener("click", () => {
  clearInterval(state.timerId);
  state.timerId = null;
  state.timer = getFocusSeconds();
  els.timerToggle.textContent = "Iniciar";
  renderTimer();
});

init().catch((error) => {
  els.readerContent.innerHTML = `<h1>Erro ao carregar</h1><p>${escapeHtml(error.message)}</p>`;
});
