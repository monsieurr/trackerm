const STORAGE_KEY = "minimal-task-time-tracker-v1";
const DAY_KEY_RE = /^\d{4}-\d{2}-\d{2}$/;
const Shared = window.MentalyShared;

const I18N = {
  en: {
    page_title: "Day Details",
    back_link: "Back to Main App",
    tasks_title: "Tasks",
    tasks_empty: "No completed tasks for this day.",
    timer_title: "Timer Sessions",
    timer_empty: "No timer session for this day.",
    mood_title: "Daily Mood and Feelings",
    mood_empty: "No daily mood/feeling entry for this day.",
    beck_title: "Observations",
    beck_empty: "No observation entry for this day.",
    mood_label: "Mood",
    sleep_label: "Sleep",
    social_label: "Social",
    isolation_label: "Isolation",
    note_label: "Note",
    task_notes_label: "Task notes",
    timer_mode: "Mode",
    timer_started: "Started",
    timer_duration: "Duration",
    beck_entry: "Entry",
    beck_step: "Step",
    beck_when_date: "When (date)",
    beck_when_time: "When (time)",
    beck_situation: "Situation",
    beck_where: "Where",
    beck_who: "Who",
    beck_primary_emotion: "Primary emotion",
    beck_secondary_emotions: "Other emotions",
    beck_intensity: "Emotion intensity",
    beck_thought: "Thought",
    beck_thought_belief: "Thought belief",
    beck_memory: "Memories/images",
    beck_behavior: "Behavior",
    beck_results: "Results",
    beck_entourage: "Entourage reaction",
    beck_for: "Arguments for",
    beck_against: "Arguments against",
    beck_nuanced: "Nuanced thought",
    beck_belief_now: "Belief now",
    mode_stopwatch: "Chronometre",
    mode_countdown: "Compte a rebours",
    mood_1: "1. Very Low",
    mood_2: "2. Low",
    mood_3: "3. Neutral",
    mood_4: "4. Good",
    mood_5: "5. Very Good"
  },
  fr: {
    page_title: "Details du jour",
    back_link: "Retour a l'application",
    tasks_title: "Taches",
    tasks_empty: "Aucune tache completee ce jour.",
    timer_title: "Sessions de timer",
    timer_empty: "Aucune session de timer ce jour.",
    mood_title: "Humeur et Ressentis du Jour",
    mood_empty: "Aucune entree d'humeur pour ce jour.",
    beck_title: "Observations",
    beck_empty: "Aucune observation pour ce jour.",
    mood_label: "Humeur",
    sleep_label: "Sommeil",
    social_label: "Social",
    isolation_label: "Isolement",
    note_label: "Note",
    task_notes_label: "Notes de taches",
    timer_mode: "Mode",
    timer_started: "Debut",
    timer_duration: "Duree",
    beck_entry: "Entree",
    beck_step: "Etape",
    beck_when_date: "Quand (date)",
    beck_when_time: "Quand (heure)",
    beck_situation: "Situation",
    beck_where: "Ou",
    beck_who: "Avec qui",
    beck_primary_emotion: "Emotion principale",
    beck_secondary_emotions: "Autres emotions",
    beck_intensity: "Intensite emotion",
    beck_thought: "Pensee",
    beck_thought_belief: "Croyance pensee",
    beck_memory: "Souvenirs/images",
    beck_behavior: "Comportement",
    beck_results: "Resultats",
    beck_entourage: "Reaction entourage",
    beck_for: "Arguments pour",
    beck_against: "Arguments contre",
    beck_nuanced: "Pensee nuancee",
    beck_belief_now: "Croyance maintenant",
    mode_stopwatch: "Chronometre",
    mode_countdown: "Compte a rebours",
    mood_1: "1. Tres bas",
    mood_2: "2. Bas",
    mood_3: "3. Neutre",
    mood_4: "4. Bien",
    mood_5: "5. Tres bien"
  }
};

document.addEventListener("DOMContentLoaded", initDayPage);

function initDayPage() {
  const params = new URLSearchParams(window.location.search);
  const state = loadState(params);
  const dayKey = resolveDayKey(params);
  applyDayDataSnapshot(params, state, dayKey);
  const display = resolveDisplaySettings(state, params);
  const locale = display.locale;

  document.documentElement.lang = locale;
  applyDisplaySettings(display);

  renderStaticLabels(locale);
  renderDayLabel(dayKey, locale);
  renderTasks(state, dayKey, locale);
  renderTimerSessions(state, dayKey, locale);
  renderObservation(state, dayKey, locale);
  renderBeckEntries(state, dayKey, locale);
}

function applyDayDataSnapshot(params, state, dayKey) {
  const snapshot = parseDayDataSnapshot(params);
  if (!snapshot || typeof snapshot !== "object") {
    return;
  }
  if (!state.history || typeof state.history !== "object") {
    state.history = {};
  }
  if (!state.dailyTasks || typeof state.dailyTasks !== "object") {
    state.dailyTasks = {};
  }
  if (!state.timerSessions || typeof state.timerSessions !== "object") {
    state.timerSessions = {};
  }
  if (!state.observations || typeof state.observations !== "object") {
    state.observations = {};
  }
  if (!state.beck || typeof state.beck !== "object") {
    state.beck = {};
  }

  state.history[dayKey] = normalizeStringList(snapshot.history);
  state.dailyTasks[dayKey] = normalizeStringList(snapshot.dailyTasks);
  state.timerSessions[dayKey] = normalizeTimerSessions(snapshot.timerSessions);
  state.observations[dayKey] = normalizeObservation(snapshot.observation);
  state.beck[dayKey] = normalizeBeckEntries(snapshot.beck, dayKey);
}

function parseDayDataSnapshot(params) {
  if (!(params instanceof URLSearchParams)) {
    return null;
  }
  const raw = params.get("dayData");
  if (!raw) {
    return null;
  }
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

function resolveDayKey(params) {
  const raw = (params.get("day") || "").trim();
  if (DAY_KEY_RE.test(raw)) {
    return raw;
  }
  return todayKey();
}

function resolveDisplaySettings(state, params) {
  const fromState = state && state.settings ? state.settings : {};
  const stateTheme = fromState.theme === "dark" ? "dark" : "light";
  const stateUi = fromState.uiStyle === "modern" ? "modern" : "classic";
  const stateLocale = fromState.locale === "fr" ? "fr" : "en";
  const stateAccent = sanitizeHexColor(fromState.accent || "");

  const themeParam = (params.get("theme") || "").trim().toLowerCase();
  const uiParam = (params.get("ui") || "").trim().toLowerCase();
  const localeParam = (params.get("locale") || "").trim().toLowerCase();
  const accentParam = sanitizeHexColor((params.get("accent") || "").trim());

  return {
    theme: themeParam === "dark" || themeParam === "light" ? themeParam : stateTheme,
    uiStyle: uiParam === "modern" || uiParam === "classic" ? uiParam : stateUi,
    locale: localeParam === "fr" || localeParam === "en" ? localeParam : stateLocale,
    accent: accentParam || stateAccent
  };
}

function applyDisplaySettings(settings) {
  const theme = settings && settings.theme === "dark" ? "dark" : "light";
  const uiStyle = settings && settings.uiStyle === "modern" ? "modern" : "classic";
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.setAttribute("data-ui", uiStyle);
  applyAccent(settings && typeof settings.accent === "string" ? settings.accent : "", theme);
}

function renderStaticLabels(locale) {
  const t = translate(locale);
  document.title = `${t("page_title")} - Mentaly`;
  text("page-title", t("page_title"));
  text("back-link", t("back_link"));
  text("tasks-title", t("tasks_title"));
  text("timer-title", t("timer_title"));
  text("mood-title", t("mood_title"));
  text("beck-title", t("beck_title"));
}

function renderDayLabel(dayKey, locale) {
  const date = dateFromKey(dayKey);
  const dateText = date
    ? date.toLocaleDateString(locale === "fr" ? "fr-FR" : "en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      })
    : dayKey;
  text("day-label", `${dayKey} - ${dateText}`);
}

function renderTasks(state, dayKey, locale) {
  const t = translate(locale);
  const list = byId("tasks-list");
  list.textContent = "";
  const done = Array.isArray(state.history && state.history[dayKey]) ? state.history[dayKey] : [];
  if (!done.length) {
    text("tasks-empty", t("tasks_empty"));
    return;
  }
  text("tasks-empty", "");
  done.forEach((task) => {
    const li = document.createElement("li");
    li.textContent = `● ${task}`;
    list.appendChild(li);
  });
}

function renderTimerSessions(state, dayKey, locale) {
  const t = translate(locale);
  const list = byId("timer-list");
  list.textContent = "";
  const sessions = normalizeTimerSessions(state.timerSessions && state.timerSessions[dayKey]);
  if (!sessions.length) {
    text("timer-empty", t("timer_empty"));
    return;
  }
  text("timer-empty", "");
  sessions
    .slice()
    .sort((a, b) => String(a.startedAt).localeCompare(String(b.startedAt)))
    .forEach((session) => {
      const li = document.createElement("li");
      const started = new Date(session.startedAt);
      const startedText = Number.isNaN(started.getTime())
        ? session.startedAt
        : started.toLocaleTimeString(locale === "fr" ? "fr-FR" : "en-US", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
          });
      const modeLabel = session.mode === "countdown" ? t("mode_countdown") : t("mode_stopwatch");
      li.textContent = `${t("timer_mode")}: ${modeLabel} | ${t("timer_started")}: ${startedText} | ${t("timer_duration")}: ${formatDuration(session.durationSeconds)}`;
      list.appendChild(li);
    });
}

function renderObservation(state, dayKey, locale) {
  const t = translate(locale);
  const table = byId("mood-table");
  table.textContent = "";
  const obs = normalizeObservation(state.observations && state.observations[dayKey]);
  if (!observationHasContent(obs)) {
    text("mood-empty", t("mood_empty"));
    return;
  }
  text("mood-empty", "");

  const tbody = document.createElement("tbody");
  addRow(tbody, t("mood_label"), obs.mood ? t(`mood_${obs.mood}`) : "-");
  addRow(tbody, t("sleep_label"), String(obs.metrics.sleep));
  addRow(tbody, t("social_label"), String(obs.metrics.social));
  addRow(tbody, t("isolation_label"), String(obs.metrics.isolation));
  addRow(tbody, t("note_label"), obs.note || "-");
  const taskNotes = Object.entries(obs.taskNotes)
    .map(([task, note]) => `${task}: ${note}`)
    .join("\n");
  addRow(tbody, t("task_notes_label"), taskNotes || "-");
  table.appendChild(tbody);
}

function renderBeckEntries(state, dayKey, locale) {
  const t = translate(locale);
  const container = byId("beck-list");
  container.textContent = "";
  const entries = normalizeBeckEntries(state.beck && state.beck[dayKey], dayKey);
  if (!entries.length) {
    text("beck-empty", t("beck_empty"));
    return;
  }
  text("beck-empty", "");
  entries.forEach((entry, index) => {
    const card = document.createElement("article");
    card.className = "entry-card";

    const title = document.createElement("h3");
    title.textContent = `${t("beck_entry")} ${index + 1}`;
    card.appendChild(title);

    const table = document.createElement("table");
    table.className = "entry-table";
    const tbody = document.createElement("tbody");
    addRow(tbody, t("beck_step"), String(entry.step));
    addRow(tbody, t("beck_when_date"), entry.whenDate || "-");
    addRow(tbody, t("beck_when_time"), entry.whenTime || "-");
    addRow(tbody, t("beck_situation"), entry.situationText || "-");
    addRow(tbody, t("beck_where"), listText(entry.whereSelected));
    addRow(tbody, t("beck_who"), listText(entry.whoSelected));
    addRow(tbody, t("beck_primary_emotion"), entry.primaryEmotion || "-");
    addRow(tbody, t("beck_secondary_emotions"), listText(entry.secondaryEmotions));
    addRow(tbody, t("beck_intensity"), String(entry.emotionIntensity));
    addRow(tbody, t("beck_thought"), entry.thoughtText || "-");
    addRow(tbody, t("beck_thought_belief"), String(entry.thoughtBelief));
    addRow(tbody, t("beck_memory"), entry.memoryText || "-");
    addRow(tbody, t("beck_behavior"), entry.behaviorText || "-");
    addRow(tbody, t("beck_results"), entry.resultsText || "-");
    addRow(tbody, t("beck_entourage"), entry.entourageText || "-");
    addRow(tbody, t("beck_for"), entry.forText || "-");
    addRow(tbody, t("beck_against"), entry.againstText || "-");
    addRow(tbody, t("beck_nuanced"), entry.nuancedText || "-");
    addRow(tbody, t("beck_belief_now"), String(entry.beliefNow));
    table.appendChild(tbody);
    card.appendChild(table);
    container.appendChild(card);
  });
}

function addRow(tbody, label, value) {
  const row = document.createElement("tr");
  const left = document.createElement("th");
  left.textContent = label;
  const right = document.createElement("td");
  right.textContent = value;
  row.appendChild(left);
  row.appendChild(right);
  tbody.appendChild(row);
}

function loadState(params) {
  const preferSnapshot = params instanceof URLSearchParams && params.get("snapshot") === "1";
  const fromStorage = loadStateFromStorage();
  const fromWindowName = loadStateFromWindowName();
  const validStorage = isStateSchemaValid(fromStorage);
  const validWindow = isStateSchemaValid(fromWindowName);

  if (preferSnapshot && validWindow) {
    return fromWindowName;
  }

  if (validStorage && validWindow) {
    return stateDensityScore(fromWindowName) > stateDensityScore(fromStorage)
      ? fromWindowName
      : fromStorage;
  }

  if (validStorage) {
    return fromStorage;
  }

  if (validWindow) {
    return fromWindowName;
  }

  return {};
}

function stateDensityScore(candidate) {
  if (!candidate || typeof candidate !== "object") {
    return 0;
  }
  let score = 0;
  score += Array.isArray(candidate.tasks) ? candidate.tasks.length : 0;
  score += objectArraySize(candidate.history);
  score += objectArraySize(candidate.dailyTasks);
  score += objectArraySize(candidate.timerSessions);
  score += objectKeysCount(candidate.observations);
  score += objectKeysCount(candidate.beck);
  return score;
}

function objectArraySize(value) {
  if (!value || typeof value !== "object") {
    return 0;
  }
  return Object.values(value).reduce((total, item) => {
    if (!Array.isArray(item)) {
      return total;
    }
    return total + item.length;
  }, 0);
}

function objectKeysCount(value) {
  if (!value || typeof value !== "object") {
    return 0;
  }
  return Object.keys(value).length;
}

function loadStateFromStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function loadStateFromWindowName() {
  try {
    const raw = typeof window.name === "string" ? window.name : "";
    if (!raw.startsWith("mentaly-state:")) {
      return null;
    }
    const payload = raw.slice("mentaly-state:".length);
    const parsed = JSON.parse(payload);
    window.name = "";
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

function isStateSchemaValid(candidate) {
  return Boolean(
    candidate &&
    typeof candidate === "object" &&
    candidate.settings &&
    typeof candidate.settings === "object" &&
    Array.isArray(candidate.tasks) &&
    candidate.history &&
    typeof candidate.history === "object"
  );
}

function applyAccent(accentInput, theme) {
  Shared.applyAccent(accentInput, theme, document.documentElement, Shared.DEFAULT_ACCENT_BY_THEME);
}

function sanitizeHexColor(value) {
  return Shared.sanitizeHexColor(value);
}

function normalizeObservation(entry) {
  return Shared.normalizeObservation(entry, {
    sanitizeTaskName: (value) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "")
  });
}

function observationHasContent(observation) {
  return Shared.observationHasContent(observation);
}

function normalizeBeckEntries(entryOrEntries, dayKey) {
  if (!entryOrEntries) {
    return [];
  }
  const list = Array.isArray(entryOrEntries) ? entryOrEntries : [entryOrEntries];
  return list
    .filter((entry) => entry && typeof entry === "object")
    .map((entry) => normalizeBeckEntry(entry, dayKey));
}

function normalizeBeckEntry(entry, dayKey) {
  return Shared.normalizeBeckEntry(entry, dayKey);
}

function normalizeTimerSessions(rawSessions) {
  if (!Array.isArray(rawSessions)) {
    return [];
  }
  return rawSessions
    .map((session) => normalizeTimerSession(session))
    .filter((session) => session !== null);
}

function normalizeTimerSession(session) {
  const normalized = Shared.normalizeTimerSession(session);
  if (!normalized) {
    return null;
  }
  return {
    mode: normalized.mode,
    durationSeconds: normalized.durationSeconds,
    startedAt: typeof session.startedAt === "string" ? session.startedAt : ""
  };
}

function normalizeStringList(values) {
  if (!Array.isArray(values)) {
    return [];
  }
  const out = [];
  const seen = new Set();
  values.forEach((value) => {
    if (typeof value !== "string" || !value.trim() || seen.has(value)) {
      return;
    }
    seen.add(value);
    out.push(value.trim());
  });
  return out;
}

function listText(values) {
  return values && values.length ? values.join(", ") : "-";
}

function translate(locale) {
  const dictionary = locale === "fr" ? I18N.fr : I18N.en;
  return (key) => dictionary[key] || I18N.en[key] || key;
}

function text(id, value) {
  byId(id).textContent = value;
}

function byId(id) {
  return document.getElementById(id);
}

function dateFromKey(dayKey) {
  return Shared.dateFromKey(dayKey);
}

function todayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDuration(totalSeconds) {
  return Shared.formatDuration(totalSeconds);
}
