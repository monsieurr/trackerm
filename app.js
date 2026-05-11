const STORAGE_KEY = "minimal-task-time-tracker-v1";
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const BECK_WHERE_DEFAULT = ["home", "school", "street", "work"];
const BECK_WHO_DEFAULT = ["friend", "family", "coworker"];
const BECK_EMOTION_DEFAULT = [
  "anxiety",
  "anger",
  "sadness",
  "fear",
  "disappointment",
  "guilt",
  "loneliness",
  "shame",
  "frustration",
  "jealousy"
];
const MOODS = [1, 2, 3, 4, 5];
const BECK_STEPS = [1, 2, 3, 4, 5];
const SOUNDSCAPE_KEYS = ["cafe", "fire", "rain", "wind", "storm"];
const DEBUG = false;
const DEFAULT_ACCENT_BY_THEME = Object.freeze({
  light: { accent: "#2c63f6", accentStrong: "#194dd8", onAccent: "#ffffff", link: "#1d4ed8" },
  dark: { accent: "#8ea8ff", accentStrong: "#6f90ff", onAccent: "#0b1530", link: "#98b4ff" }
});

const TRANSLATIONS = {
  en: {
    app_title: "Minimalist Task & Time Tracker",
    orb_label: "Accent orb (click random, double-click reset)",
    language_label: "ENGLISH",
    nav_theme: "Theme",
    nav_timer: "Timer",
    nav_soundscape: "Soundscape",
    nav_daily_mood: "Daily Mood and Feelings",
    nav_beck: "Observations",
    nav_tasks: "Tasks",
    nav_calendar: "Calendar",
    nav_data: "Import/Export",
    sidebar_display_date: "Displayed day",
    day_today: "Go to Today",
    day_prev_label: "Previous day",
    day_next_label: "Next day",
    theme_title: "Theme",
    theme_switch_dark: "Switch to Dark",
    theme_switch_light: "Switch to Light",
    theme_style_switch_modern: "Switch to Modern UI",
    theme_style_switch_classic: "Switch to Classic UI",
    timer_title: "Simple Timer",
    timer_title_stopwatch: "Chronometre",
    timer_title_countdown: "Compte a rebours",
    timer_mode_label: "Mode",
    timer_mode_stopwatch: "Chrono (0→)",
    timer_mode_countdown: "Countdown (→0)",
    timer_mode_toggle_to_countdown: "Switch to Compte a rebours",
    timer_mode_toggle_to_stopwatch: "Switch to Chronometre",
    timer_countdown_label: "Countdown duration",
    timer_load: "Load",
    timer_start: "Start",
    timer_stop: "Stop",
    timer_reset: "Reset",
    soundscape_title: "Soundscape Mixer",
    soundscape_description: "Create a unique ambient mix with five sound layers.",
    soundscape_toggle_start: "Start Soundscape",
    soundscape_toggle_stop: "Stop Soundscape",
    soundscape_status_on: "On",
    soundscape_status_off: "Off",
    soundscape_cafe: "Cafe",
    soundscape_fire: "Fire",
    soundscape_rain: "Rain",
    soundscape_wind: "Wind",
    soundscape_storm: "Storm",
    daily_title: "Daily Mood and Feelings",
    daily_mood_prompt: "How do you feel today?",
    daily_indicators_title: "Key Indicators",
    daily_sleep: "Sleep quality",
    daily_social: "Social interaction quality",
    daily_isolation: "Isolation feeling",
    daily_goal_notes_title: "Goal Notes (Displayed Day)",
    daily_general_note: "General day note",
    daily_general_note_placeholder: "Context, events, behavior around you...",
    observation_for: "Observation for",
    mood_1: "1. Very Low",
    mood_2: "2. Low",
    mood_3: "3. Neutral",
    mood_4: "4. Good",
    mood_5: "5. Very Good",
    table_task: "Task",
    table_done: "Done",
    table_note: "Note",
    table_no_tasks: "No tasks available yet.",
    note_optional: "Optional note",
    beck_title: "Observations",
    beck_for: "Observations for",
    beck_entry_label: "Entry",
    beck_entry_add: "New entry",
    beck_entry_delete: "Delete entry",
    beck_entry_name: "Entry",
    beck_step1_title: "1. Situation",
    beck_step2_title: "2. Emotions",
    beck_step3_title: "3. Thoughts",
    beck_step4_title: "4. Behavior and Results",
    beck_step5_title: "5. Restructuring",
    beck_when_date: "When (date)",
    beck_when_time: "When (time)",
    beck_situation_prompt: "Describe the stressful situation",
    beck_situation_placeholder: "Describe what happened",
    beck_where_label: "Where were you?",
    beck_where_placeholder: "Add another place",
    beck_add_place: "Add place",
    beck_who_label: "Who were you with?",
    beck_who_placeholder: "Add another person",
    beck_add_person: "Add person",
    beck_primary_emotion: "Primary emotion",
    beck_emotion_intensity: "Emotion intensity (0-10)",
    beck_secondary_emotions: "Other emotions",
    beck_emotion_placeholder: "Add another emotion",
    beck_add_emotion: "Add emotion",
    beck_thought_prompt: "Thought that crossed your mind",
    beck_thought_placeholder: "My thought...",
    beck_thought_belief: "How true did it feel? (0-10)",
    beck_memory_prompt: "Images or memories that appeared",
    beck_memory_placeholder: "Memories, images...",
    beck_behavior_prompt: "What did you do?",
    beck_behavior_placeholder: "I did...",
    beck_results_prompt: "Immediate results",
    beck_results_placeholder: "What happened right after?",
    beck_entourage_prompt: "Reaction of people around you",
    beck_entourage_placeholder: "How others reacted",
    beck_for_prompt: "Arguments supporting the thought",
    beck_for_placeholder: "Evidence for...",
    beck_against_prompt: "Arguments against the thought",
    beck_against_placeholder: "Evidence against...",
    beck_nuanced_prompt: "Balanced / nuanced thought",
    beck_nuanced_placeholder: "A more balanced thought",
    beck_belief_now: "How true does the initial thought feel now? (0-10)",
    beck_prev: "Previous",
    beck_next: "Continue",
    beck_finish: "Done",
    beck_where_home: "At home",
    beck_where_school: "At school",
    beck_where_street: "In the street",
    beck_where_work: "At work",
    beck_who_friend: "Friend",
    beck_who_family: "Family",
    beck_who_coworker: "Coworker",
    beck_emotion_anxiety: "Anxiety",
    beck_emotion_anger: "Anger",
    beck_emotion_sadness: "Sadness",
    beck_emotion_fear: "Fear",
    beck_emotion_disappointment: "Disappointment",
    beck_emotion_guilt: "Guilt",
    beck_emotion_loneliness: "Loneliness",
    beck_emotion_shame: "Shame",
    beck_emotion_frustration: "Frustration",
    beck_emotion_jealousy: "Jealousy",
    tasks_title: "Tasks & Habits",
    tasks_add_label: "Add tasks",
    tasks_repeat_label: "Repeat",
    tasks_input_placeholder: "Gym, Coding, Reading",
    tasks_add_button: "Add Task",
    tasks_edit: "Edit",
    tasks_remove: "Remove",
    tasks_toggle_hint: "Click a task to toggle completion for the displayed day.",
    tasks_last7: "Last 7 Days",
    tasks_empty: "No tasks yet.",
    calendar_title: "Calendar View",
    calendar_prev: "Previous Month",
    calendar_next: "Next Month",
    calendar_more: "more",
    calendar_meta_timer: "Timer",
    calendar_meta_beck: "Beck",
    calendar_meta_mood: "Mood",
    calendar_click_hint: "Click a day number to load that day across sections.",
    data_title: "Data Portability",
    data_export_link: "Export Markdown",
    data_import_hint: "Import `.md` (mentaly format) or Jardin Mental export `.txt` (append only).",
    data_upload_label: "Upload file",
    data_paste_label: "Or paste content",
    data_paste_placeholder: "Paste Markdown or Jardin Mental export JSON",
    data_import_button: "Import Data",
    footer_top: "Back to top",
    msg_task_empty: "Task name cannot be empty.",
    msg_task_added: "Task added:",
    msg_task_renamed: "Task renamed:",
    msg_task_removed: "Task removed:",
    prompt_task_rename: "Rename task:",
    confirm_task_remove: "Remove this task?",
    msg_file_loaded: "Loaded file:",
    msg_import_empty: "Paste content or upload a file first.",
    msg_import_done: "Import completed.",
    msg_import_merged: "Import merged. Existing data was kept.",
    msg_import_failed: "Import failed:",
    msg_observation_saved: "Observation note saved.",
    msg_goal_saved: "Goal note saved.",
    msg_indicator_saved: "Saved indicator:",
    msg_timer_loaded: "Countdown loaded:",
    msg_timer_invalid: "Invalid time. Use HH:MM:SS.",
    msg_timer_set_duration: "Set a countdown duration above 00:00:00.",
    msg_soundscape_unsupported: "Soundscape is not supported in this browser.",
    msg_added: "Added:",
    md_settings: "# Settings",
    md_tasks: "# Tasks",
    md_daily_tasks: "# Daily Tasks",
    md_observations: "# Observations",
    md_goal_notes: "### Goal Notes",
    md_beck: "# Beck Columns",
    md_timer_sessions: "# Timer Sessions"
  },
  fr: {
    app_title: "Suivi Minimaliste Taches & Temps",
    orb_label: "Orbe accent (clic aleatoire, double-clic reset)",
    language_label: "FRANCAIS",
    nav_theme: "Theme",
    nav_timer: "Chrono",
    nav_soundscape: "Ambiance",
    nav_daily_mood: "Humeur et Ressentis du Jour",
    nav_beck: "Observations",
    nav_tasks: "Tâches",
    nav_calendar: "Calendrier",
    nav_data: "Import/Export",
    sidebar_display_date: "Jour affiche",
    day_today: "Aller a aujourd'hui",
    day_prev_label: "Jour precedent",
    day_next_label: "Jour suivant",
    theme_title: "Theme",
    theme_switch_dark: "Passer en sombre",
    theme_switch_light: "Passer en clair",
    theme_style_switch_modern: "Passer en interface moderne",
    theme_style_switch_classic: "Passer en interface classique",
    timer_title: "Chronometre",
    timer_title_stopwatch: "Chronometre",
    timer_title_countdown: "Compte a rebours",
    timer_mode_label: "Mode",
    timer_mode_stopwatch: "Chrono (0→)",
    timer_mode_countdown: "Compte a rebours (→0)",
    timer_mode_toggle_to_countdown: "Basculer en compte a rebours",
    timer_mode_toggle_to_stopwatch: "Basculer en chronometre",
    timer_countdown_label: "Duree du compte a rebours",
    timer_load: "Charger",
    timer_start: "Demarrer",
    timer_stop: "Stop",
    timer_reset: "Reinitialiser",
    soundscape_title: "Mixeur d'ambiance",
    soundscape_description: "Composez une ambiance unique avec cinq couches sonores.",
    soundscape_toggle_start: "Demarrer ambiance",
    soundscape_toggle_stop: "Stop ambiance",
    soundscape_status_on: "Actif",
    soundscape_status_off: "Arret",
    soundscape_cafe: "Cafe",
    soundscape_fire: "Feu",
    soundscape_rain: "Pluie",
    soundscape_wind: "Vent",
    soundscape_storm: "Orage",
    daily_title: "Humeur et Ressentis du Jour",
    daily_mood_prompt: "Comment vous sentez-vous aujourd'hui ?",
    daily_indicators_title: "Indicateurs Cles",
    daily_sleep: "Qualite du sommeil",
    daily_social: "Qualite des interactions sociales",
    daily_isolation: "Sentiment d'isolement",
    daily_goal_notes_title: "Notes d'Objectifs (Jour affiche)",
    daily_general_note: "Note generale du jour",
    daily_general_note_placeholder: "Contexte, evenements, comportement de l'entourage...",
    observation_for: "Observation du",
    mood_1: "1. Tres bas",
    mood_2: "2. Bas",
    mood_3: "3. Neutre",
    mood_4: "4. Bien",
    mood_5: "5. Tres bien",
    table_task: "Tache",
    table_done: "Fait",
    table_note: "Note",
    table_no_tasks: "Aucune tache pour l'instant.",
    note_optional: "Note optionnelle",
    beck_title: "Observations",
    beck_for: "Observations du",
    beck_entry_label: "Entree",
    beck_entry_add: "Nouvelle entree",
    beck_entry_delete: "Supprimer entree",
    beck_entry_name: "Entree",
    beck_step1_title: "1. La situation",
    beck_step2_title: "2. Vos emotions",
    beck_step3_title: "3. Vos pensees",
    beck_step4_title: "4. Comportement et resultats",
    beck_step5_title: "5. Restructuration",
    beck_when_date: "Quand (date)",
    beck_when_time: "Quand (heure)",
    beck_situation_prompt: "Decrivez la situation source de stress ou d'angoisse",
    beck_situation_placeholder: "Racontez factuellement la situation",
    beck_where_label: "Ou etiez-vous ?",
    beck_where_placeholder: "Ajouter un autre lieu",
    beck_add_place: "Ajouter lieu",
    beck_who_label: "Et avec qui ?",
    beck_who_placeholder: "Ajouter une connaissance",
    beck_add_person: "Ajouter personne",
    beck_primary_emotion: "Emotion principale",
    beck_emotion_intensity: "Intensite de l'emotion (0-10)",
    beck_secondary_emotions: "Autres emotions",
    beck_emotion_placeholder: "Ajouter une autre emotion",
    beck_add_emotion: "Ajouter emotion",
    beck_thought_prompt: "Quelle pensee a traverse votre esprit ?",
    beck_thought_placeholder: "Mes pensees...",
    beck_thought_belief: "A quel point cette pensee semblait juste ? (0-10)",
    beck_memory_prompt: "Quelles images ou souvenirs ont traverse l'esprit ?",
    beck_memory_placeholder: "Souvenirs, images...",
    beck_behavior_prompt: "Qu'avez-vous fait ?",
    beck_behavior_placeholder: "J'ai fait...",
    beck_results_prompt: "Quels resultats immediats ?",
    beck_results_placeholder: "Que se passe-t-il juste apres ?",
    beck_entourage_prompt: "Reaction de votre entourage",
    beck_entourage_placeholder: "Comment les autres ont reagi",
    beck_for_prompt: "Arguments en faveur de la pensee",
    beck_for_placeholder: "Elements qui valident la pensee...",
    beck_against_prompt: "Arguments en defaveur de la pensee",
    beck_against_placeholder: "Elements qui nuancent ou dementent...",
    beck_nuanced_prompt: "Pensee plus nuancee/adaptee",
    beck_nuanced_placeholder: "Formulez une pensee plus equilibree",
    beck_belief_now: "A quel point la pensee initiale semble juste maintenant ? (0-10)",
    beck_prev: "Precedent",
    beck_next: "Continuer",
    beck_finish: "Terminer",
    beck_where_home: "A la maison",
    beck_where_school: "Au lycee",
    beck_where_street: "Dans la rue",
    beck_where_work: "Au travail",
    beck_who_friend: "Ami",
    beck_who_family: "Famille",
    beck_who_coworker: "Collegue",
    beck_emotion_anxiety: "Anxiete",
    beck_emotion_anger: "Colere",
    beck_emotion_sadness: "Tristesse",
    beck_emotion_fear: "Peur",
    beck_emotion_disappointment: "Deception",
    beck_emotion_guilt: "Culpabilite",
    beck_emotion_loneliness: "Solitude",
    beck_emotion_shame: "Honte",
    beck_emotion_frustration: "Frustration",
    beck_emotion_jealousy: "Jalousie",
    tasks_title: "Tâches & Habitudes",
    tasks_add_label: "Ajouter tache",
    tasks_repeat_label: "Repetition",
    tasks_input_placeholder: "Sport, Coding, Lecture",
    tasks_add_button: "Ajouter tache",
    tasks_edit: "Modifier",
    tasks_remove: "Supprimer",
    tasks_toggle_hint: "Cliquez sur une tache pour cocher/decocher le jour affiche.",
    tasks_last7: "7 derniers jours",
    tasks_empty: "Aucune tache.",
    calendar_title: "Vue Calendrier",
    calendar_prev: "Mois precedent",
    calendar_next: "Mois suivant",
    calendar_more: "autres",
    calendar_meta_timer: "Chrono",
    calendar_meta_beck: "Beck",
    calendar_meta_mood: "Humeur",
    calendar_click_hint: "Cliquez sur un numero de jour pour charger ce jour dans toutes les sections.",
    data_title: "Portabilite des Donnees",
    data_export_link: "Exporter Markdown",
    data_import_hint: "Importez un `.md` (format mentaly) ou export Jardin Mental `.txt` (ajout uniquement).",
    data_upload_label: "Televerser un fichier",
    data_paste_label: "Ou coller le contenu",
    data_paste_placeholder: "Collez le Markdown ou JSON Jardin Mental",
    data_import_button: "Importer donnees",
    footer_top: "Retour en haut",
    msg_task_empty: "Le nom de la tache ne peut pas etre vide.",
    msg_task_added: "Tache ajoutee :",
    msg_task_renamed: "Tache renommee :",
    msg_task_removed: "Tache supprimee :",
    prompt_task_rename: "Renommer la tache :",
    confirm_task_remove: "Supprimer cette tache ?",
    msg_file_loaded: "Fichier charge :",
    msg_import_empty: "Collez du contenu ou televersez un fichier d'abord.",
    msg_import_done: "Import termine.",
    msg_import_merged: "Import fusionne. Les donnees existantes ont ete conservees.",
    msg_import_failed: "Import echoue :",
    msg_observation_saved: "Note du jour enregistree.",
    msg_goal_saved: "Note objectif enregistree.",
    msg_indicator_saved: "Indicateur enregistre :",
    msg_timer_loaded: "Compte a rebours charge :",
    msg_timer_invalid: "Heure invalide. Utilisez HH:MM:SS.",
    msg_timer_set_duration: "Choisissez une duree superieure a 00:00:00.",
    msg_soundscape_unsupported: "L'ambiance sonore n'est pas supportee sur ce navigateur.",
    msg_added: "Ajoute :",
    md_settings: "# Settings",
    md_tasks: "# Tasks",
    md_daily_tasks: "# Taches du jour",
    md_observations: "# Observations",
    md_goal_notes: "### Goal Notes",
    md_beck: "# Beck Columns",
    md_timer_sessions: "# Timer Sessions"
  }
};

const DEFAULT_STATE = Object.freeze({
  settings: {
    theme: "light",
    locale: "en",
    uiStyle: "classic",
    accent: "",
    soundscape: { cafe: 0, fire: 0, rain: 0, wind: 0, storm: 0 }
  },
  tasks: [],
  dailyTasks: {},
  history: {},
  observations: {},
  beck: {},
  timerSessions: {}
});

const dom = {};
const Shared = window.MentalyShared;
let state = loadState();
let calendarCursor = firstDayOfMonth(new Date());
let activeDateKey = todayKey();
let timerMode = "stopwatch";
let timerTickerId = null;
const timerRuntime = {
  stopwatch: { seconds: 0, running: false, startedAtMs: 0, startedFromSeconds: 0 },
  countdown: { seconds: 0, running: false, startedAtMs: 0, startedFromSeconds: 0 }
};
const timerVisualState = {
  stopwatch: "idle",
  countdown: "idle"
};
const TIMER_COUNTDOWN_MAX_SECONDS = 86400;
let exportUrl = "";
const beckEntryCursorByDay = {};
let calendarClickDelayId = null;
let calendarClickDayKey = "";
let orbClickDelayId = null;
const soundscapeRuntime = {
  context: null,
  masterGain: null,
  channels: {},
  running: false
};

document.addEventListener("DOMContentLoaded", init);

/** Initialize app lifecycle and first render. */
function init() {
  cacheDom();
  timerRuntime.countdown.seconds = getCountdownSliderSeconds();
  bindEvents();
  renderTimer();
  render();
}

/** Cache frequently used DOM references. */
function cacheDom() {
  dom.themeToggle = document.getElementById("theme-toggle");
  dom.styleToggle = document.getElementById("style-toggle");
  dom.accentOrb = document.getElementById("accent-orb");
  dom.languageToggle = document.getElementById("language-toggle");
  dom.languageLabel = document.getElementById("language-label");
  dom.timerTitle = document.getElementById("timer-title");
  dom.timerDisplay = document.getElementById("timer-display");
  dom.timerModeToggle = document.getElementById("timer-mode-toggle");
  dom.timerCountdownControls = document.getElementById("timer-countdown-controls");
  dom.timerCountdownSlider = document.getElementById("timer-countdown-slider");
  dom.timerCountdownValue = document.getElementById("timer-countdown-value");
  dom.timerStart = document.getElementById("timer-start");
  dom.timerStop = document.getElementById("timer-stop");
  dom.timerReset = document.getElementById("timer-reset");
  dom.soundscapeToggle = document.getElementById("soundscape-toggle");
  dom.soundscapeStatus = document.getElementById("soundscape-status");
  dom.soundscapeSliders = {
    cafe: document.getElementById("soundscape-cafe"),
    fire: document.getElementById("soundscape-fire"),
    rain: document.getElementById("soundscape-rain"),
    wind: document.getElementById("soundscape-wind"),
    storm: document.getElementById("soundscape-storm")
  };
  dom.soundscapeValues = {
    cafe: document.getElementById("soundscape-cafe-value"),
    fire: document.getElementById("soundscape-fire-value"),
    rain: document.getElementById("soundscape-rain-value"),
    wind: document.getElementById("soundscape-wind-value"),
    storm: document.getElementById("soundscape-storm-value")
  };
  dom.taskForm = document.getElementById("task-form");
  dom.taskInput = document.getElementById("task-input");
  dom.taskRepeat = document.getElementById("task-repeat");
  dom.taskList = document.getElementById("task-list");
  dom.weekTable = document.getElementById("week-table");
  dom.prevMonth = document.getElementById("prev-month");
  dom.nextMonth = document.getElementById("next-month");
  dom.monthLabel = document.getElementById("month-label");
  dom.calendarTable = document.getElementById("calendar-table");
  dom.exportMd = document.getElementById("export-md");
  dom.importFile = document.getElementById("import-file");
  dom.importText = document.getElementById("import-text");
  dom.importButton = document.getElementById("import-button");
  dom.message = document.getElementById("message");
  dom.dayPicker = document.getElementById("day-picker");
  dom.dayPrev = document.getElementById("day-prev");
  dom.dayNext = document.getElementById("day-next");
  dom.dayToday = document.getElementById("day-today");
  dom.backToTop = document.getElementById("back-to-top");

  dom.observationDate = document.getElementById("observation-date");
  dom.moodButtons = document.getElementById("mood-buttons");
  dom.metricSleep = document.getElementById("metric-sleep");
  dom.metricSocial = document.getElementById("metric-social");
  dom.metricIsolation = document.getElementById("metric-isolation");
  dom.metricSleepValue = document.getElementById("metric-sleep-value");
  dom.metricSocialValue = document.getElementById("metric-social-value");
  dom.metricIsolationValue = document.getElementById("metric-isolation-value");
  dom.goalNotesTable = document.getElementById("goal-notes-table");
  dom.dayNote = document.getElementById("day-note");

  dom.beckDate = document.getElementById("beck-date");
  dom.beckEntrySelect = document.getElementById("beck-entry-select");
  dom.beckEntryAdd = document.getElementById("beck-entry-add");
  dom.beckEntryDelete = document.getElementById("beck-entry-delete");
  dom.beckSteps = document.getElementById("beck-steps");
  dom.beckStepPanels = BECK_STEPS.map((step) => document.getElementById(`beck-step-${step}`));
  dom.beckDateInput = document.getElementById("beck-date-input");
  dom.beckTimeInput = document.getElementById("beck-time-input");
  dom.beckSituationText = document.getElementById("beck-situation-text");
  dom.beckWhereChips = document.getElementById("beck-where-chips");
  dom.beckWhereInput = document.getElementById("beck-where-input");
  dom.beckWhereAdd = document.getElementById("beck-where-add");
  dom.beckWhoChips = document.getElementById("beck-who-chips");
  dom.beckWhoInput = document.getElementById("beck-who-input");
  dom.beckWhoAdd = document.getElementById("beck-who-add");
  dom.beckPrimaryEmotionChips = document.getElementById("beck-primary-emotion-chips");
  dom.beckSecondaryEmotionChips = document.getElementById("beck-secondary-emotion-chips");
  dom.beckEmotionInput = document.getElementById("beck-emotion-input");
  dom.beckEmotionAdd = document.getElementById("beck-emotion-add");
  dom.beckIntensity = document.getElementById("beck-intensity");
  dom.beckIntensityValue = document.getElementById("beck-intensity-value");
  dom.beckThoughtText = document.getElementById("beck-thought-text");
  dom.beckThoughtBelief = document.getElementById("beck-thought-belief");
  dom.beckThoughtBeliefValue = document.getElementById("beck-thought-belief-value");
  dom.beckMemoryText = document.getElementById("beck-memory-text");
  dom.beckBehaviorText = document.getElementById("beck-behavior-text");
  dom.beckResultsText = document.getElementById("beck-results-text");
  dom.beckEntourageText = document.getElementById("beck-entourage-text");
  dom.beckForText = document.getElementById("beck-for-text");
  dom.beckAgainstText = document.getElementById("beck-against-text");
  dom.beckNuancedText = document.getElementById("beck-nuanced-text");
  dom.beckBeliefNow = document.getElementById("beck-belief-now");
  dom.beckBeliefNowValue = document.getElementById("beck-belief-now-value");
  dom.beckPrev = document.getElementById("beck-prev");
  dom.beckNext = document.getElementById("beck-next");
}

/** Wire event handlers to UI controls. */
function bindEvents() {
  dom.languageToggle.addEventListener("click", () => {
    const nextLocale = state.settings.locale === "en" ? "fr" : "en";
    updateState((next) => {
      next.settings.locale = nextLocale;
    }, `locale:${nextLocale}`);
  });

  dom.themeToggle.addEventListener("click", (event) => {
    event.preventDefault();
    const nextTheme = state.settings.theme === "light" ? "dark" : "light";
    updateState((next) => {
      next.settings.theme = nextTheme;
    }, `theme:${nextTheme}`);
  });
  dom.styleToggle.addEventListener("click", (event) => {
    event.preventDefault();
    const nextStyle = state.settings.uiStyle === "modern" ? "classic" : "modern";
    updateState((next) => {
      next.settings.uiStyle = nextStyle;
    }, `ui-style:${nextStyle}`);
  });
  dom.accentOrb.addEventListener("click", () => {
    if (orbClickDelayId !== null) {
      window.clearTimeout(orbClickDelayId);
    }
    orbClickDelayId = window.setTimeout(() => {
      orbClickDelayId = null;
      const nextAccent = generateRandomAccentHex(state.settings.theme);
      updateState((next) => {
        next.settings.accent = nextAccent;
      }, `accent:${nextAccent}`);
    }, 220);
  });
  dom.accentOrb.addEventListener("dblclick", (event) => {
    event.preventDefault();
    if (orbClickDelayId !== null) {
      window.clearTimeout(orbClickDelayId);
      orbClickDelayId = null;
    }
    updateState((next) => {
      next.settings.accent = "";
    }, "accent-reset");
  });

  dom.taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = sanitizeTaskName(dom.taskInput.value);
    if (!name) {
      showMessage(t("msg_task_empty"), true);
      return;
    }
    const repeat = Boolean(dom.taskRepeat.checked);
    const day = activeDateKey;
    updateState((next) => {
      if (repeat) {
        if (!next.tasks.includes(name)) {
          next.tasks.push(name);
        }
        return;
      }
      if (!next.dailyTasks[day]) {
        next.dailyTasks[day] = [];
      }
      if (!next.dailyTasks[day].includes(name)) {
        next.dailyTasks[day].push(name);
      }
    }, `add-task:${name}:${repeat ? "repeat" : day}`);
    dom.taskInput.value = "";
    showMessage(`${t("msg_task_added")} ${name}`);
  });

  dom.prevMonth.addEventListener("click", (event) => {
    event.preventDefault();
    calendarCursor = firstDayOfMonth(
      new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() - 1, 1)
    );
    renderCalendar();
  });
  dom.nextMonth.addEventListener("click", (event) => {
    event.preventDefault();
    calendarCursor = firstDayOfMonth(
      new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() + 1, 1)
    );
    renderCalendar();
  });
  dom.dayPrev.addEventListener("click", () => {
    const baseDate = dateFromKey(activeDateKey) || new Date();
    setActiveDate(formatDateKey(addDays(baseDate, -1)), "day-prev");
  });
  dom.dayNext.addEventListener("click", () => {
    const baseDate = dateFromKey(activeDateKey) || new Date();
    setActiveDate(formatDateKey(addDays(baseDate, 1)), "day-next");
  });
  dom.dayToday.addEventListener("click", (event) => {
    event.preventDefault();
    setActiveDate(todayKey(), "day-today");
  });
  dom.dayPicker.addEventListener("change", () => {
    const picked = dom.dayPicker.value;
    if (isDateKey(picked)) {
      setActiveDate(picked, "day-picker");
    }
  });
  dom.backToTop.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    document.getElementById("top").scrollIntoView({ block: "start", behavior: "auto" });
  });

  dom.timerStart.addEventListener("click", startTimer);
  dom.timerStop.addEventListener("click", stopTimer);
  dom.timerReset.addEventListener("click", resetTimer);
  dom.timerCountdownSlider.addEventListener("input", () => {
    const seconds = getCountdownSliderSeconds();
    renderCountdownValue(seconds);
    if (timerMode === "countdown" && !timerRuntime.countdown.running) {
      timerRuntime.countdown.seconds = seconds;
      timerVisualState.countdown = "idle";
      renderTimer();
    }
  });
  dom.timerModeToggle.addEventListener("click", () => {
    timerMode = timerMode === "countdown" ? "stopwatch" : "countdown";
    renderTimer();
    renderTimerControls();
  });
  dom.soundscapeToggle.addEventListener("click", toggleSoundscape);
  SOUNDSCAPE_KEYS.forEach((key) => {
    const slider = dom.soundscapeSliders[key];
    const valueSpan = dom.soundscapeValues[key];
    slider.addEventListener("input", () => {
      const level = clampNumber(Number(slider.value), 0, 100);
      valueSpan.textContent = String(level);
      applySoundscapePreviewLevel(key, level);
    });
    slider.addEventListener("change", () => {
      const level = clampNumber(Number(slider.value), 0, 100);
      updateState((next) => {
        next.settings.soundscape[key] = level;
      }, `soundscape:${key}:${level}`);
    });
  });

  dom.importFile.addEventListener("change", async () => {
    const file = dom.importFile.files && dom.importFile.files[0];
    if (!file) {
      return;
    }
    dom.importText.value = await file.text();
    showMessage(`${t("msg_file_loaded")} ${file.name}`);
  });

  dom.importButton.addEventListener("click", () => {
    const payload = dom.importText.value.trim();
    if (!payload) {
      showMessage(t("msg_import_empty"), true);
      return;
    }
    try {
      const importedState = parseImportedText(payload);
      state = mergeStateAppend(state, importedState);
      saveState(state);
      render();
      showMessage(t("msg_import_merged"));
    } catch (error) {
      showMessage(`${t("msg_import_failed")} ${error.message}`, true);
    }
  });

  dom.moodButtons.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-mood]");
    if (!button) {
      return;
    }
    const mood = Number(button.getAttribute("data-mood"));
    const day = activeDateKey;
    setObservationForDay(day, (entry) => {
      entry.mood = entry.mood === mood ? null : mood;
    }, `mood:${day}:${mood}`);
  });

  bindMetricControl(dom.metricSleep, dom.metricSleepValue, "sleep");
  bindMetricControl(dom.metricSocial, dom.metricSocialValue, "social");
  bindMetricControl(dom.metricIsolation, dom.metricIsolationValue, "isolation");

  dom.dayNote.addEventListener("change", () => {
    const day = activeDateKey;
    setObservationForDay(day, (entry) => {
      entry.note = dom.dayNote.value.trim();
    }, `day-note:${day}`);
    showMessage(t("msg_observation_saved"));
  });

  dom.goalNotesTable.addEventListener("change", (event) => {
    const target = event.target;
    const day = activeDateKey;
    if (target.matches("input[type=\"checkbox\"][data-task]")) {
      const task = target.getAttribute("data-task");
      if (!task) {
        return;
      }
      setTaskCompletion(task, day, target.checked, `goal-checkbox:${task}:${day}`);
      return;
    }
    if (target.matches("input[type=\"text\"][data-note-task]")) {
      const task = target.getAttribute("data-note-task");
      if (!task) {
        return;
      }
      const value = target.value.trim();
      setObservationForDay(day, (entry) => {
        if (!value) {
          delete entry.taskNotes[task];
        } else {
          entry.taskNotes[task] = value;
        }
      }, `goal-note:${task}:${day}`);
      showMessage(t("msg_goal_saved"));
    }
  });

  dom.beckSteps.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-step]");
    if (!button) {
      return;
    }
    const step = Number(button.getAttribute("data-step"));
    const day = activeDateKey;
    setBeckForDay(day, (entry) => {
      entry.step = clampNumber(step, 1, 5);
    }, `beck-step:${day}:${step}`);
  });
  dom.beckSteps.addEventListener("keydown", (event) => {
    const day = activeDateKey;
    const current = getBeckEntry(state, day).step;
    let nextStep = current;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextStep = clampNumber(current + 1, 1, 5);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextStep = clampNumber(current - 1, 1, 5);
    } else if (event.key === "Home") {
      nextStep = 1;
    } else if (event.key === "End") {
      nextStep = 5;
    } else {
      return;
    }
    event.preventDefault();
    setBeckForDay(day, (entry) => {
      entry.step = nextStep;
    }, `beck-step-key:${day}:${nextStep}`);
  });
  dom.beckPrev.addEventListener("click", () => {
    const day = activeDateKey;
    setBeckForDay(day, (entry) => {
      entry.step = clampNumber(entry.step - 1, 1, 5);
    }, `beck-prev:${day}`);
  });
  dom.beckNext.addEventListener("click", () => {
    const day = activeDateKey;
    setBeckForDay(day, (entry) => {
      entry.step = clampNumber(entry.step + 1, 1, 5);
    }, `beck-next:${day}`);
  });
  dom.beckEntrySelect.addEventListener("change", () => {
    const day = activeDateKey;
    const index = clampNumber(Number(dom.beckEntrySelect.value), 0, 9999);
    setBeckEntryCursor(day, index);
    renderBeckPanel();
  });
  dom.beckEntryAdd.addEventListener("click", () => {
    const day = activeDateKey;
    updateState((next) => {
      const existing = Array.isArray(next.beck[day]) ? next.beck[day] : [];
      if (!existing.length) {
        next.beck[day] = [emptyBeckEntry(day)];
        setBeckEntryCursor(day, 0);
        return;
      }
      const entries = existing;
      entries.push(emptyBeckEntry(day));
      setBeckEntryCursor(day, entries.length - 1);
    }, `beck-entry-add:${day}`);
  });
  dom.beckEntryDelete.addEventListener("click", () => {
    const day = activeDateKey;
    updateState((next) => {
      const entries = ensureBeckEntries(next, day);
      const index = getBeckEntryCursor(day, entries.length);
      if (index < 0 || index >= entries.length) {
        return;
      }
      entries.splice(index, 1);
      if (!entries.length) {
        delete next.beck[day];
      }
      setBeckEntryCursor(day, Math.max(0, index - 1));
    }, `beck-entry-delete:${day}`);
  });

  bindBeckTextChange(dom.beckDateInput, "whenDate");
  bindBeckTextChange(dom.beckTimeInput, "whenTime");
  bindBeckTextChange(dom.beckSituationText, "situationText");
  bindBeckTextChange(dom.beckThoughtText, "thoughtText");
  bindBeckTextChange(dom.beckMemoryText, "memoryText");
  bindBeckTextChange(dom.beckBehaviorText, "behaviorText");
  bindBeckTextChange(dom.beckResultsText, "resultsText");
  bindBeckTextChange(dom.beckEntourageText, "entourageText");
  bindBeckTextChange(dom.beckForText, "forText");
  bindBeckTextChange(dom.beckAgainstText, "againstText");
  bindBeckTextChange(dom.beckNuancedText, "nuancedText");

  bindRangeField(dom.beckIntensity, dom.beckIntensityValue, "emotionIntensity", "beck");
  bindRangeField(dom.beckThoughtBelief, dom.beckThoughtBeliefValue, "thoughtBelief", "beck");
  bindRangeField(dom.beckBeliefNow, dom.beckBeliefNowValue, "beliefNow", "beck");

  dom.beckWhereChips.addEventListener("click", (event) => {
    const token = getTokenFromEvent(event);
    if (!token) {
      return;
    }
    toggleBeckSelected("where", token);
  });
  dom.beckWhoChips.addEventListener("click", (event) => {
    const token = getTokenFromEvent(event);
    if (!token) {
      return;
    }
    toggleBeckSelected("who", token);
  });
  dom.beckPrimaryEmotionChips.addEventListener("click", (event) => {
    const token = getTokenFromEvent(event);
    if (!token) {
      return;
    }
    const day = activeDateKey;
    setBeckForDay(day, (entry) => {
      entry.primaryEmotion = entry.primaryEmotion === token ? "" : token;
    }, `beck-primary:${day}:${token}`);
  });
  dom.beckSecondaryEmotionChips.addEventListener("click", (event) => {
    const token = getTokenFromEvent(event);
    if (!token) {
      return;
    }
    const day = activeDateKey;
    setBeckForDay(day, (entry) => {
      entry.secondaryEmotions = toggleInArray(entry.secondaryEmotions, token);
    }, `beck-secondary:${day}:${token}`);
  });

  dom.beckWhereAdd.addEventListener("click", () => {
    addBeckCustomOption("where", dom.beckWhereInput.value);
    dom.beckWhereInput.value = "";
  });
  dom.beckWhoAdd.addEventListener("click", () => {
    addBeckCustomOption("who", dom.beckWhoInput.value);
    dom.beckWhoInput.value = "";
  });
  dom.beckEmotionAdd.addEventListener("click", () => {
    addBeckCustomOption("emotion", dom.beckEmotionInput.value);
    dom.beckEmotionInput.value = "";
  });
}

/** Apply deterministic state transition and refresh UI. */
function updateState(mutator, reason) {
  const next = cloneState(state);
  mutator(next);
  state = normalizeState(next);
  saveState(state);
  debugLog("[state]", reason, state);
  render();
}

/** Set displayed day and align calendar cursor with it. */
function setActiveDate(dayKey, reason) {
  if (!isDateKey(dayKey)) {
    return;
  }
  activeDateKey = dayKey;
  const parsed = dateFromKey(dayKey);
  if (parsed) {
    calendarCursor = firstDayOfMonth(parsed);
  }
  debugLog("[view-date]", reason, activeDateKey);
  render();
}

/** Start stopwatch interval if not already running. */
function startTimer() {
  const activeTimer = timerRuntime[timerMode];
  if (activeTimer.running) {
    return;
  }
  if (timerMode === "countdown" && activeTimer.seconds <= 0) {
    const seconds = getCountdownSliderSeconds();
    if (seconds <= 0) {
      showMessage(t("msg_timer_set_duration"), true);
      return;
    }
    activeTimer.seconds = seconds;
    renderTimer();
  }
  timerVisualState[timerMode] = "running";
  activeTimer.running = true;
  activeTimer.startedAtMs = Date.now();
  activeTimer.startedFromSeconds = activeTimer.seconds;
  ensureTimerTicker();
  renderTimer();
}

/** Stop stopwatch and clear active interval. */
function stopTimer() {
  stopTimerMode(timerMode, "manual-stop");
  renderTimer();
}

/** Reset stopwatch to zero and clear active interval. */
function resetTimer() {
  const activeTimer = timerRuntime[timerMode];
  if (activeTimer.running) {
    stopTimerMode(timerMode, "reset");
  }
  if (timerMode === "countdown") {
    activeTimer.seconds = getCountdownSliderSeconds();
  } else {
    activeTimer.seconds = 0;
  }
  activeTimer.startedAtMs = 0;
  activeTimer.startedFromSeconds = activeTimer.seconds;
  timerVisualState[timerMode] = "idle";
  renderTimer();
}

/** Ensure timer ticker runs when at least one mode is active. */
function ensureTimerTicker() {
  if (timerTickerId !== null) {
    return;
  }
  timerTickerId = window.setInterval(tickTimers, 1000);
}

/** Tick both timer modes and keep their runtime states independent. */
function tickTimers() {
  const now = Date.now();
  let hasChange = false;
  if (timerRuntime.stopwatch.running) {
    const runtime = timerRuntime.stopwatch;
    if (!runtime.startedAtMs) {
      runtime.startedAtMs = now;
      runtime.startedFromSeconds = runtime.seconds;
    }
    const elapsed = Math.floor((now - runtime.startedAtMs) / 1000);
    const computed = Math.max(0, runtime.startedFromSeconds + elapsed);
    if (computed !== runtime.seconds) {
      runtime.seconds = computed;
      hasChange = true;
    }
  }
  if (timerRuntime.countdown.running) {
    const runtime = timerRuntime.countdown;
    if (!runtime.startedAtMs) {
      runtime.startedAtMs = now;
      runtime.startedFromSeconds = runtime.seconds;
    }
    const elapsed = Math.floor((now - runtime.startedAtMs) / 1000);
    const computed = Math.max(0, runtime.startedFromSeconds - elapsed);
    if (computed !== runtime.seconds) {
      runtime.seconds = computed;
      hasChange = true;
    }
    if (runtime.seconds === 0) {
      stopTimerMode("countdown", "auto-complete");
    }
  }
  syncTimerTickerState();
  if (hasChange) {
    renderTimer();
  }
}

/** Stop ticker only when no timer mode is running. */
function syncTimerTickerState() {
  if (timerRuntime.stopwatch.running || timerRuntime.countdown.running) {
    ensureTimerTicker();
    return;
  }
  if (timerTickerId !== null) {
    window.clearInterval(timerTickerId);
    timerTickerId = null;
  }
}

/** Stop a specific timer mode and optionally store completed session. */
function stopTimerMode(mode, reason) {
  const runtime = timerRuntime[mode];
  if (!runtime || !runtime.running) {
    return;
  }
  runtime.running = false;
  const elapsedSeconds = computeTimerElapsedSeconds(mode, runtime);
  const startedAtMs = Number(runtime.startedAtMs || 0);
  if (elapsedSeconds > 0 && startedAtMs > 0) {
    recordTimerSession(mode, startedAtMs, elapsedSeconds, reason);
  }
  if (mode === "countdown" && reason === "auto-complete") {
    timerVisualState[mode] = "finished";
  } else if (mode === "stopwatch" && reason === "manual-stop") {
    timerVisualState[mode] = "stopped";
  } else {
    timerVisualState[mode] = "idle";
  }
  runtime.startedAtMs = 0;
  runtime.startedFromSeconds = runtime.seconds;
  syncTimerTickerState();
}

/** Compute elapsed seconds for a timer run from runtime metadata. */
function computeTimerElapsedSeconds(mode, runtime) {
  if (mode === "countdown") {
    return Math.max(0, Number(runtime.startedFromSeconds || 0) - Number(runtime.seconds || 0));
  }
  return Math.max(0, Number(runtime.seconds || 0) - Number(runtime.startedFromSeconds || 0));
}

/** Persist a finished timer run as a daily entry. */
function recordTimerSession(mode, startedAtMs, durationSeconds, reason) {
  const startDate = new Date(startedAtMs);
  if (Number.isNaN(startDate.getTime())) {
    return;
  }
  const dayKey = formatDateKey(startDate);
  updateState((next) => {
    if (!next.timerSessions[dayKey]) {
      next.timerSessions[dayKey] = [];
    }
    next.timerSessions[dayKey].push({
      mode,
      startedAt: startDate.toISOString(),
      durationSeconds: clampNumber(durationSeconds, 1, 86400)
    });
  }, `timer-session:${mode}:${reason}:${dayKey}`);
}

/** Render static and state-driven UI blocks. */
function render() {
  applyTheme(state.settings.theme);
  applyUiStyle(state.settings.uiStyle);
  applyAccent(state.settings.accent, state.settings.theme);
  renderLanguage();
  renderDayControls();
  renderThemeLink();
  renderTimer();
  renderTimerControls();
  renderSoundscape();
  renderTaskList();
  renderWeekTable();
  renderCalendar();
  renderObservationPanel();
  renderBeckPanel();
  updateExportLink();
}

/** Render runtime language text and attributes. */
function renderLanguage() {
  document.documentElement.lang = state.settings.locale;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    element.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.getAttribute("data-i18n-aria-label");
    element.setAttribute("aria-label", t(key));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.getAttribute("data-i18n-placeholder");
    element.setAttribute("placeholder", t(key));
  });
  if (dom.accentOrb) {
    dom.accentOrb.setAttribute("title", t("orb_label"));
  }
  dom.languageToggle.textContent = state.settings.locale === "en" ? "FR" : "ENGLISH";
}

/** Render currently displayed day controls. */
function renderDayControls() {
  dom.dayPicker.value = activeDateKey;
}

/** Render timer output. */
function renderTimer() {
  dom.timerDisplay.textContent = formatDuration(timerRuntime[timerMode].seconds);
  dom.timerDisplay.classList.toggle("timer-blink-stopped", timerVisualState[timerMode] === "stopped");
  dom.timerDisplay.classList.toggle("timer-blink-finished", timerVisualState[timerMode] === "finished");
}

/** Render timer mode specific controls. */
function renderTimerControls() {
  const isCountdown = timerMode === "countdown";
  dom.timerTitle.textContent = isCountdown ? t("timer_title_countdown") : t("timer_title_stopwatch");
  dom.timerModeToggle.textContent = isCountdown
    ? t("timer_mode_toggle_to_stopwatch")
    : t("timer_mode_toggle_to_countdown");
  dom.timerModeToggle.setAttribute("aria-pressed", String(isCountdown));
  dom.timerCountdownControls.hidden = !isCountdown;
  renderCountdownValue(getCountdownSliderSeconds());
}

/** Render soundscape controls from persistent settings. */
function renderSoundscape() {
  const levels = getSoundscapeLevels(state);
  SOUNDSCAPE_KEYS.forEach((key) => {
    const slider = dom.soundscapeSliders[key];
    const value = dom.soundscapeValues[key];
    slider.value = String(levels[key]);
    value.textContent = String(levels[key]);
  });
  dom.soundscapeToggle.textContent = soundscapeRuntime.running
    ? t("soundscape_toggle_stop")
    : t("soundscape_toggle_start");
  dom.soundscapeToggle.setAttribute("aria-pressed", String(soundscapeRuntime.running));
  dom.soundscapeStatus.textContent = soundscapeRuntime.running
    ? t("soundscape_status_on")
    : t("soundscape_status_off");
  if (soundscapeRuntime.context) {
    applySoundscapeMix(levels);
  }
}

/** Toggle soundscape playback on/off. */
function toggleSoundscape() {
  if (soundscapeRuntime.running) {
    void stopSoundscape();
    return;
  }
  void startSoundscape();
}

/** Start soundscape context and apply current mix. */
async function startSoundscape() {
  if (!ensureSoundscapeAudio()) {
    showMessage(t("msg_soundscape_unsupported"), true);
    return;
  }
  try {
    await soundscapeRuntime.context.resume();
    soundscapeRuntime.running = true;
    applySoundscapeMix(getSoundscapeLevels(state));
    renderSoundscape();
  } catch {
    showMessage(t("msg_soundscape_unsupported"), true);
  }
}

/** Suspend soundscape context while keeping mixer levels intact. */
async function stopSoundscape() {
  if (!soundscapeRuntime.context) {
    soundscapeRuntime.running = false;
    renderSoundscape();
    return;
  }
  try {
    await soundscapeRuntime.context.suspend();
  } catch (error) {
    console.warn("Soundscape suspend failed.", error);
  }
  soundscapeRuntime.running = false;
  renderSoundscape();
}

/** Create audio graph once and keep channels reusable for the session. */
function ensureSoundscapeAudio() {
  if (soundscapeRuntime.context) {
    return true;
  }
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    return false;
  }
  const context = new AudioCtx();
  const master = context.createGain();
  master.gain.value = 0.75;
  master.connect(context.destination);
  soundscapeRuntime.context = context;
  soundscapeRuntime.masterGain = master;
  soundscapeRuntime.channels = {
    cafe: createCafeChannel(context, master),
    fire: createFireChannel(context, master),
    rain: createRainChannel(context, master),
    wind: createWindChannel(context, master),
    storm: createStormChannel(context, master)
  };
  applySoundscapeMix(getSoundscapeLevels(state));
  return true;
}

/** Apply all mixer levels to active channel gains. */
function applySoundscapeMix(levels) {
  SOUNDSCAPE_KEYS.forEach((key) => {
    const channel = soundscapeRuntime.channels[key];
    if (!channel || typeof channel.setLevel !== "function") {
      return;
    }
    channel.setLevel(clampNumber(Number(levels[key]), 0, 100) / 100);
  });
}

/** Apply immediate preview while a slider is moving. */
function applySoundscapePreviewLevel(key, level) {
  const channel = soundscapeRuntime.channels[key];
  if (!channel || typeof channel.setLevel !== "function") {
    return;
  }
  channel.setLevel(clampNumber(Number(level), 0, 100) / 100);
}

/** Create loopable white-noise buffer used as base for multiple channels. */
function createWhiteNoiseBuffer(context, seconds) {
  const sampleRate = context.sampleRate;
  const frameCount = Math.max(1, Math.floor(sampleRate * seconds));
  const buffer = context.createBuffer(1, frameCount, sampleRate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < frameCount; i += 1) {
    channel[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

/** Create looped source from reusable white-noise buffer. */
function createLoopingNoiseSource(context, noiseBuffer) {
  const source = context.createBufferSource();
  source.buffer = noiseBuffer;
  source.loop = true;
  source.start();
  return source;
}

/** Build rain channel using bright filtered noise. */
function createRainChannel(context, destination) {
  const source = createLoopingNoiseSource(context, createWhiteNoiseBuffer(context, 12));
  const high = context.createBiquadFilter();
  high.type = "highpass";
  high.frequency.value = 1400;
  const low = context.createBiquadFilter();
  low.type = "lowpass";
  low.frequency.value = 9000;
  const gain = context.createGain();
  gain.gain.value = 0;
  source.connect(high);
  high.connect(low);
  low.connect(gain);
  gain.connect(destination);
  return {
    setLevel(level) {
      gain.gain.value = level * 0.52;
    }
  };
}

/** Build wind channel using filtered noise and slow amplitude modulation. */
function createWindChannel(context, destination) {
  const source = createLoopingNoiseSource(context, createWhiteNoiseBuffer(context, 12));
  const band = context.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = 460;
  band.Q.value = 0.7;
  const gain = context.createGain();
  gain.gain.value = 0;
  const lfo = context.createOscillator();
  lfo.type = "sine";
  lfo.frequency.value = 0.08;
  const lfoDepth = context.createGain();
  lfoDepth.gain.value = 0;
  lfo.connect(lfoDepth);
  lfoDepth.connect(gain.gain);
  lfo.start();
  source.connect(band);
  band.connect(gain);
  gain.connect(destination);
  return {
    setLevel(level) {
      gain.gain.value = level * 0.24;
      lfoDepth.gain.value = level * 0.08;
    }
  };
}

/** Build fire channel with mid/high noise and faster crackle modulation. */
function createFireChannel(context, destination) {
  const source = createLoopingNoiseSource(context, createWhiteNoiseBuffer(context, 10));
  const band = context.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = 1350;
  band.Q.value = 1.1;
  const gain = context.createGain();
  gain.gain.value = 0;
  const crackle = context.createOscillator();
  crackle.type = "triangle";
  crackle.frequency.value = 8.5;
  const crackleDepth = context.createGain();
  crackleDepth.gain.value = 0;
  crackle.connect(crackleDepth);
  crackleDepth.connect(gain.gain);
  crackle.start();
  source.connect(band);
  band.connect(gain);
  gain.connect(destination);
  return {
    setLevel(level) {
      gain.gain.value = level * 0.2;
      crackleDepth.gain.value = level * 0.1;
    }
  };
}

/** Build storm channel with dark noise plus low rumble oscillator. */
function createStormChannel(context, destination) {
  const noiseSource = createLoopingNoiseSource(context, createWhiteNoiseBuffer(context, 14));
  const low = context.createBiquadFilter();
  low.type = "lowpass";
  low.frequency.value = 240;
  const noiseGain = context.createGain();
  noiseGain.gain.value = 0;
  const rumbleOsc = context.createOscillator();
  rumbleOsc.type = "sine";
  rumbleOsc.frequency.value = 56;
  const rumbleGain = context.createGain();
  rumbleGain.gain.value = 0;
  const lfo = context.createOscillator();
  lfo.type = "sine";
  lfo.frequency.value = 0.11;
  const lfoDepth = context.createGain();
  lfoDepth.gain.value = 0;
  lfo.connect(lfoDepth);
  lfoDepth.connect(noiseGain.gain);
  lfo.start();
  rumbleOsc.start();
  noiseSource.connect(low);
  low.connect(noiseGain);
  noiseGain.connect(destination);
  rumbleOsc.connect(rumbleGain);
  rumbleGain.connect(destination);
  return {
    setLevel(level) {
      noiseGain.gain.value = level * 0.24;
      rumbleGain.gain.value = level * 0.16;
      lfoDepth.gain.value = level * 0.07;
    }
  };
}

/** Build cafe channel with soft chatter-like body and gentle hum. */
function createCafeChannel(context, destination) {
  const noiseSource = createLoopingNoiseSource(context, createWhiteNoiseBuffer(context, 12));
  const band = context.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = 760;
  band.Q.value = 0.45;
  const noiseGain = context.createGain();
  noiseGain.gain.value = 0;
  const voice1 = context.createOscillator();
  voice1.type = "triangle";
  voice1.frequency.value = 170;
  const voice2 = context.createOscillator();
  voice2.type = "sine";
  voice2.frequency.value = 225;
  const voice3 = context.createOscillator();
  voice3.type = "sine";
  voice3.frequency.value = 305;
  const voiceGain1 = context.createGain();
  const voiceGain2 = context.createGain();
  const voiceGain3 = context.createGain();
  voiceGain1.gain.value = 0;
  voiceGain2.gain.value = 0;
  voiceGain3.gain.value = 0;
  const lfo = context.createOscillator();
  lfo.type = "sine";
  lfo.frequency.value = 0.16;
  const lfoDepth = context.createGain();
  lfoDepth.gain.value = 0;
  lfo.connect(lfoDepth);
  lfoDepth.connect(noiseGain.gain);
  lfo.start();
  voice1.start();
  voice2.start();
  voice3.start();
  noiseSource.connect(band);
  band.connect(noiseGain);
  noiseGain.connect(destination);
  voice1.connect(voiceGain1);
  voice2.connect(voiceGain2);
  voice3.connect(voiceGain3);
  voiceGain1.connect(destination);
  voiceGain2.connect(destination);
  voiceGain3.connect(destination);
  return {
    setLevel(level) {
      noiseGain.gain.value = level * 0.16;
      voiceGain1.gain.value = level * 0.045;
      voiceGain2.gain.value = level * 0.032;
      voiceGain3.gain.value = level * 0.024;
      lfoDepth.gain.value = level * 0.03;
    }
  };
}

/** Render theme toggle text from current state. */
function renderThemeLink() {
  dom.themeToggle.textContent =
    state.settings.theme === "light" ? t("theme_switch_dark") : t("theme_switch_light");
  dom.styleToggle.textContent =
    state.settings.uiStyle === "modern" ? t("theme_style_switch_classic") : t("theme_style_switch_modern");
}

/** Render task list with today dot toggles. */
function renderTaskList() {
  const selectedDay = activeDateKey;
  const selectedTasks = new Set(state.history[selectedDay] || []);
  const tasksForDay = getTasksForDay(state, selectedDay);
  const repeatedSet = new Set(state.tasks || []);
  dom.taskList.textContent = "";
  if (!tasksForDay.length) {
    const empty = document.createElement("li");
    empty.textContent = t("tasks_empty");
    dom.taskList.appendChild(empty);
    return;
  }
  tasksForDay.forEach((taskName) => {
    const item = document.createElement("li");
    item.className = "task-item-row";
    const button = document.createElement("button");
    const repeatMeta = document.createElement("label");
    const editButton = document.createElement("button");
    const removeButton = document.createElement("button");
    const repeatTick = document.createElement("input");
    const repeatText = document.createElement("span");
    const isRepeat = repeatedSet.has(taskName);
    const doneToday = selectedTasks.has(taskName);
    button.type = "button";
    button.className = doneToday ? "task-link done" : "task-link";
    button.textContent = doneToday ? `● ${taskName}` : taskName;
    button.setAttribute("aria-pressed", String(doneToday));
    button.addEventListener("click", () => {
      toggleTaskForDate(taskName, selectedDay);
    });
    repeatMeta.className = "task-repeat-meta tiny";
    repeatTick.type = "checkbox";
    repeatTick.checked = isRepeat;
    repeatTick.disabled = true;
    repeatTick.tabIndex = -1;
    repeatTick.setAttribute("aria-hidden", "true");
    repeatText.textContent = t("tasks_repeat_label");
    repeatMeta.appendChild(repeatTick);
    repeatMeta.appendChild(repeatText);
    editButton.type = "button";
    editButton.className = "task-link tiny";
    editButton.textContent = t("tasks_edit");
    editButton.addEventListener("click", () => {
      renameTask(taskName, selectedDay, isRepeat);
    });
    removeButton.type = "button";
    removeButton.className = "task-link tiny";
    removeButton.textContent = t("tasks_remove");
    removeButton.addEventListener("click", () => {
      removeTask(taskName, selectedDay, isRepeat);
    });
    item.appendChild(button);
    item.appendChild(repeatMeta);
    item.appendChild(editButton);
    item.appendChild(removeButton);
    dom.taskList.appendChild(item);
  });
}

/** Return tasks visible for a given day: repeated + one-off tasks for that day. */
function getTasksForDay(currentState, dayKey) {
  const repeated = Array.isArray(currentState.tasks) ? currentState.tasks : [];
  const daily =
    currentState.dailyTasks &&
    typeof currentState.dailyTasks === "object" &&
    Array.isArray(currentState.dailyTasks[dayKey])
      ? currentState.dailyTasks[dayKey]
      : [];
  const merged = [];
  const seen = new Set();
  repeated.forEach((task) => {
    const clean = sanitizeTaskName(task);
    if (!clean || seen.has(clean)) {
      return;
    }
    seen.add(clean);
    merged.push(clean);
  });
  daily.forEach((task) => {
    const clean = sanitizeTaskName(task);
    if (!clean || seen.has(clean)) {
      return;
    }
    seen.add(clean);
    merged.push(clean);
  });
  return merged;
}

/** Render compact last-7-days completion summary. */
function renderWeekTable() {
  dom.weekTable.textContent = "";
  const locale = localeTag();
  const baseDate = dateFromKey(activeDateKey) || new Date();
  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  const body = document.createElement("tbody");
  const bodyRow = document.createElement("tr");
  for (let i = 6; i >= 0; i -= 1) {
    const date = addDays(baseDate, -i);
    const key = formatDateKey(date);
    const head = document.createElement("th");
    head.textContent = `${date.toLocaleDateString(locale, { weekday: "short" })} ${date.getDate()}`;
    headRow.appendChild(head);
    const cell = document.createElement("td");
    const completedCount = (state.history[key] || []).length;
    cell.textContent = completedCount ? `● ${completedCount}` : "+";
    if (key === activeDateKey) {
      cell.classList.add("selected-day-cell");
    }
    cell.tabIndex = 0;
    cell.addEventListener("click", () => {
      setActiveDate(key, `week-cell:${key}`);
    });
    cell.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setActiveDate(key, `week-cell-key:${key}`);
      }
    });
    bodyRow.appendChild(cell);
  }
  thead.appendChild(headRow);
  body.appendChild(bodyRow);
  dom.weekTable.appendChild(thead);
  dom.weekTable.appendChild(body);
}

/** Render monthly table calendar with day-level task records. */
function renderCalendar() {
  const year = calendarCursor.getFullYear();
  const month = calendarCursor.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const today = todayKey();
  const selectedDay = activeDateKey;
  let day = 1;

  dom.monthLabel.textContent = new Date(year, month, 1).toLocaleDateString(localeTag(), {
    year: "numeric",
    month: "long"
  });
  dom.calendarTable.textContent = "";

  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  WEEKDAYS.forEach((label, index) => {
    const th = document.createElement("th");
    const date = new Date(2000, 0, 2 + index);
    th.textContent = date.toLocaleDateString(localeTag(), { weekday: "short" });
    th.setAttribute("data-default", label);
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);

  const tbody = document.createElement("tbody");
  while (day <= totalDays) {
    const row = document.createElement("tr");
    for (let i = 0; i < 7; i += 1) {
      const cell = document.createElement("td");
      if ((day === 1 && i < firstWeekday) || day > totalDays) {
        row.appendChild(cell);
        continue;
      }
      const date = new Date(year, month, day);
      const key = formatDateKey(date);
      const dayNumber = document.createElement("button");
      dayNumber.type = "button";
      dayNumber.className = "day-number day-select";
      dayNumber.textContent = String(day);
      dayNumber.setAttribute("aria-label", `${t("sidebar_display_date")} ${key}`);
      dayNumber.addEventListener("click", () => {
        handleCalendarDayClick(key);
      });
      cell.appendChild(dayNumber);
      if (key === today) {
        cell.classList.add("today-cell");
      }
      if (key === selectedDay) {
        cell.classList.add("selected-day-cell");
      }
      const tasksForDay = state.history[key] || [];
      if (tasksForDay.length) {
        const list = document.createElement("ul");
        list.className = "day-items";
        tasksForDay.slice(0, 3).forEach((task) => {
          const li = document.createElement("li");
          li.textContent = `● ${task}`;
          list.appendChild(li);
        });
        if (tasksForDay.length > 3) {
          const li = document.createElement("li");
          li.textContent = `+${tasksForDay.length - 3} ${t("calendar_more")}`;
          list.appendChild(li);
        }
        cell.appendChild(list);
      }
      row.appendChild(cell);
      day += 1;
    }
    tbody.appendChild(row);
  }
  dom.calendarTable.appendChild(thead);
  dom.calendarTable.appendChild(tbody);
}

/** Open daily details page in current tab. */
function openDayDetails(dayKey) {
  if (!isDateKey(dayKey)) {
    return;
  }
  try {
    window.name = `mentaly-state:${JSON.stringify(state)}`;
  } catch (error) {
    console.warn("Unable to pass state snapshot to day details.", error);
  }
  const theme = state.settings && state.settings.theme === "dark" ? "dark" : "light";
  const ui = state.settings && state.settings.uiStyle === "modern" ? "modern" : "classic";
  const locale = state.settings && state.settings.locale === "fr" ? "fr" : "en";
  const accent = sanitizeHexColor(state.settings && state.settings.accent ? state.settings.accent : "");
  const accentQuery = accent ? `&accent=${encodeURIComponent(accent)}` : "";
  const dayData = encodeURIComponent(JSON.stringify(buildDayDetailSnapshot(dayKey)));
  const url = `day.html?day=${encodeURIComponent(dayKey)}&theme=${theme}&ui=${ui}&locale=${locale}&snapshot=1&dayData=${dayData}${accentQuery}`;
  window.location.href = url;
}

/** Build compact per-day payload for robust details transport across file:// quirks. */
function buildDayDetailSnapshot(dayKey) {
  return {
    history: Array.isArray(state.history[dayKey]) ? state.history[dayKey] : [],
    dailyTasks: Array.isArray(state.dailyTasks[dayKey]) ? state.dailyTasks[dayKey] : [],
    timerSessions: Array.isArray(state.timerSessions[dayKey]) ? state.timerSessions[dayKey] : [],
    observation: state.observations[dayKey] && typeof state.observations[dayKey] === "object"
      ? state.observations[dayKey]
      : null,
    beck: Array.isArray(state.beck[dayKey]) ? state.beck[dayKey] : []
  };
}

/** Handle calendar click as single-select or double-open-details. */
function handleCalendarDayClick(dayKey) {
  if (!isDateKey(dayKey)) {
    return;
  }
  if (calendarClickDelayId !== null && calendarClickDayKey === dayKey) {
    window.clearTimeout(calendarClickDelayId);
    calendarClickDelayId = null;
    calendarClickDayKey = "";
    openDayDetails(dayKey);
    return;
  }
  if (calendarClickDelayId !== null) {
    window.clearTimeout(calendarClickDelayId);
  }
  calendarClickDayKey = dayKey;
  calendarClickDelayId = window.setTimeout(() => {
    setActiveDate(dayKey, `calendar-day:${dayKey}`);
    calendarClickDelayId = null;
    calendarClickDayKey = "";
  }, 220);
}

/** Render daily mood and indicators panel. */
function renderObservationPanel() {
  const day = activeDateKey;
  const dayDate = dateFromKey(day) || new Date();
  const dateText = dayDate.toLocaleDateString(localeTag(), {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  const observation = getObservationForDay(state, day);
  const todayTasks = new Set(state.history[day] || []);
  const repeatedTasks = getRepeatedTasks(state);
  dom.observationDate.textContent = `${t("observation_for")} ${dateText}`;

  dom.moodButtons.textContent = "";
  MOODS.forEach((value) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = value === observation.mood ? "mood-button active" : "mood-button";
    button.setAttribute("data-mood", String(value));
    button.setAttribute("aria-pressed", String(value === observation.mood));
    button.textContent = t(`mood_${value}`);
    dom.moodButtons.appendChild(button);
  });

  dom.metricSleep.value = String(observation.metrics.sleep);
  dom.metricSocial.value = String(observation.metrics.social);
  dom.metricIsolation.value = String(observation.metrics.isolation);
  dom.metricSleepValue.textContent = String(observation.metrics.sleep);
  dom.metricSocialValue.textContent = String(observation.metrics.social);
  dom.metricIsolationValue.textContent = String(observation.metrics.isolation);

  dom.goalNotesTable.textContent = "";
  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");
  [t("table_task"), t("table_done"), t("table_note")].forEach((label) => {
    const th = document.createElement("th");
    th.textContent = label;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);
  dom.goalNotesTable.appendChild(thead);

  const tbody = document.createElement("tbody");
  if (!repeatedTasks.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 3;
    cell.textContent = t("table_no_tasks");
    row.appendChild(cell);
    tbody.appendChild(row);
  } else {
    repeatedTasks.forEach((task) => {
      const row = document.createElement("tr");
      const nameCell = document.createElement("td");
      nameCell.textContent = task;
      const doneCell = document.createElement("td");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = todayTasks.has(task);
      checkbox.setAttribute("data-task", task);
      doneCell.appendChild(checkbox);
      const noteCell = document.createElement("td");
      const noteInput = document.createElement("input");
      noteInput.type = "text";
      noteInput.value = observation.taskNotes[task] || "";
      noteInput.placeholder = t("note_optional");
      noteInput.setAttribute("data-note-task", task);
      noteCell.appendChild(noteInput);
      row.appendChild(nameCell);
      row.appendChild(doneCell);
      row.appendChild(noteCell);
      tbody.appendChild(row);
    });
  }
  dom.goalNotesTable.appendChild(tbody);
  dom.dayNote.value = observation.note || "";
}

/** Return only repeated tasks (global habits), deduplicated and sanitized. */
function getRepeatedTasks(currentState) {
  const repeated = Array.isArray(currentState.tasks) ? currentState.tasks : [];
  const seen = new Set();
  const clean = [];
  repeated.forEach((task) => {
    const name = sanitizeTaskName(task);
    if (!name || seen.has(name)) {
      return;
    }
    seen.add(name);
    clean.push(name);
  });
  return clean;
}

/** Render Beck columns panel with steps and fields. */
function renderBeckPanel() {
  const day = activeDateKey;
  const storedEntries = getBeckEntriesForDay(state, day);
  const workingEntries = storedEntries.length ? storedEntries : [emptyBeckEntry(day)];
  const activeIndex = getBeckEntryCursor(day, workingEntries.length);
  const entry = workingEntries[activeIndex];
  const dayDate = dateFromKey(day) || new Date();
  dom.beckDate.textContent = `${t("beck_for")} ${dayDate.toLocaleDateString(localeTag())}`;
  renderBeckEntryControls(day, workingEntries, activeIndex, storedEntries.length > 0);
  dom.beckSteps.textContent = "";
  BECK_STEPS.forEach((step) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = step === entry.step ? "beck-step-link active" : "beck-step-link";
    button.setAttribute("data-step", String(step));
    button.setAttribute("aria-pressed", String(step === entry.step));
    button.textContent = t(`beck_step${step}_title`);
    dom.beckSteps.appendChild(button);
  });

  dom.beckStepPanels.forEach((panel, index) => {
    const active = index + 1 === entry.step;
    panel.classList.toggle("active", active);
    panel.setAttribute("aria-hidden", String(!active));
  });

  dom.beckDateInput.value = entry.whenDate;
  dom.beckTimeInput.value = entry.whenTime;
  dom.beckSituationText.value = entry.situationText;
  dom.beckThoughtText.value = entry.thoughtText;
  dom.beckMemoryText.value = entry.memoryText;
  dom.beckBehaviorText.value = entry.behaviorText;
  dom.beckResultsText.value = entry.resultsText;
  dom.beckEntourageText.value = entry.entourageText;
  dom.beckForText.value = entry.forText;
  dom.beckAgainstText.value = entry.againstText;
  dom.beckNuancedText.value = entry.nuancedText;

  dom.beckIntensity.value = String(entry.emotionIntensity);
  dom.beckIntensityValue.textContent = String(entry.emotionIntensity);
  dom.beckThoughtBelief.value = String(entry.thoughtBelief);
  dom.beckThoughtBeliefValue.textContent = String(entry.thoughtBelief);
  dom.beckBeliefNow.value = String(entry.beliefNow);
  dom.beckBeliefNowValue.textContent = String(entry.beliefNow);
  dom.beckPrev.disabled = entry.step <= 1;
  dom.beckNext.disabled = entry.step >= 5;
  dom.beckNext.textContent = entry.step >= 5 ? t("beck_finish") : t("beck_next");

  renderTokenChips(dom.beckWhereChips, buildWhereTokens(entry), entry.whereSelected);
  renderTokenChips(dom.beckWhoChips, buildWhoTokens(entry), entry.whoSelected);
  renderTokenChips(
    dom.beckPrimaryEmotionChips,
    buildEmotionTokens(entry),
    entry.primaryEmotion ? [entry.primaryEmotion] : []
  );
  renderTokenChips(dom.beckSecondaryEmotionChips, buildEmotionTokens(entry), entry.secondaryEmotions);
}

/** Render Beck entry selector and create/delete actions. */
function renderBeckEntryControls(dayKey, entries, activeIndex, hasStoredEntries) {
  dom.beckEntrySelect.textContent = "";
  entries.forEach((entry, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = formatBeckEntryLabel(entry, index);
    dom.beckEntrySelect.appendChild(option);
  });
  dom.beckEntrySelect.value = String(activeIndex);
  dom.beckEntryDelete.disabled = !hasStoredEntries;
  dom.beckEntrySelect.disabled = entries.length <= 1;
  setBeckEntryCursor(dayKey, activeIndex);
}

/** Build user-facing label for a Beck entry selector option. */
function formatBeckEntryLabel(entry, index) {
  const base = `${t("beck_entry_name")} ${index + 1}`;
  const time = normalizeTime(entry.whenTime);
  return `${base} (${time})`;
}

/** Render list of tokens as toggle buttons. */
function renderTokenChips(container, tokens, selected) {
  const selectedSet = new Set(selected);
  container.textContent = "";
  tokens.forEach((token) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = selectedSet.has(token.id) ? "chip active" : "chip";
    button.setAttribute("data-token", token.id);
    button.setAttribute("aria-pressed", String(selectedSet.has(token.id)));
    button.textContent = token.label;
    container.appendChild(button);
  });
}

/** Add custom Beck option and select it immediately. */
function addBeckCustomOption(kind, rawValue) {
  const label = sanitizeTaskName(rawValue);
  if (!label) {
    return;
  }
  const day = activeDateKey;
  const id = `custom-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;
  setBeckForDay(day, (entry) => {
    if (kind === "where") {
      entry.whereCustom.push({ id, label });
      entry.whereSelected = toggleInArray(entry.whereSelected, id, true);
    } else if (kind === "who") {
      entry.whoCustom.push({ id, label });
      entry.whoSelected = toggleInArray(entry.whoSelected, id, true);
    } else if (kind === "emotion") {
      entry.emotionCustom.push({ id, label });
      entry.secondaryEmotions = toggleInArray(entry.secondaryEmotions, id, true);
    }
  }, `beck-add-${kind}:${label}`);
  showMessage(`${t("msg_added")} ${label}`);
}

/** Toggle where/who selection in Beck section. */
function toggleBeckSelected(kind, token) {
  const day = activeDateKey;
  setBeckForDay(day, (entry) => {
    if (kind === "where") {
      entry.whereSelected = toggleInArray(entry.whereSelected, token);
    } else if (kind === "who") {
      entry.whoSelected = toggleInArray(entry.whoSelected, token);
    }
  }, `beck-${kind}:${token}`);
}

/** Toggle a task as done or undone for a given date. */
function toggleTaskForDate(taskName, dateKey) {
  const done = (state.history[dateKey] || []).includes(taskName);
  setTaskCompletion(taskName, dateKey, !done, `toggle:${taskName}:${dateKey}`);
}

/** Rename repeated or daily task while preserving completion and notes links. */
function renameTask(taskName, dayKey, isRepeatTask) {
  const nextRaw = window.prompt(t("prompt_task_rename"), taskName);
  if (nextRaw === null) {
    return;
  }
  const nextName = sanitizeTaskName(nextRaw);
  if (!nextName) {
    showMessage(t("msg_task_empty"), true);
    return;
  }
  if (nextName === taskName) {
    return;
  }
  updateState((next) => {
    if (isRepeatTask) {
      renameRepeatedTask(next, taskName, nextName);
      return;
    }
    renameDailyTask(next, dayKey, taskName, nextName);
  }, `task-rename:${isRepeatTask ? "repeat" : "daily"}:${taskName}:${nextName}:${dayKey}`);
  showMessage(`${t("msg_task_renamed")} ${taskName} -> ${nextName}`);
}

/** Remove repeated or daily task and linked day records. */
function removeTask(taskName, dayKey, isRepeatTask) {
  if (!window.confirm(t("confirm_task_remove"))) {
    return;
  }
  updateState((next) => {
    if (isRepeatTask) {
      removeRepeatedTask(next, taskName);
      return;
    }
    removeDailyTask(next, dayKey, taskName);
  }, `task-remove:${isRepeatTask ? "repeat" : "daily"}:${taskName}:${dayKey}`);
  showMessage(`${t("msg_task_removed")} ${taskName}`);
}

/** Rename repeated task across task list, completion history, and goal notes. */
function renameRepeatedTask(currentState, fromName, toName) {
  currentState.tasks = dedupeTaskList((currentState.tasks || []).map((task) => (
    task === fromName ? toName : task
  )));
  renameTaskInAllDays(currentState.history, fromName, toName);
  renameTaskNoteInAllDays(currentState.observations, fromName, toName);
}

/** Remove repeated task globally from list, completion history, and goal notes. */
function removeRepeatedTask(currentState, taskName) {
  currentState.tasks = dedupeTaskList((currentState.tasks || []).filter((task) => task !== taskName));
  removeTaskInAllDays(currentState.history, taskName);
  removeTaskNoteInAllDays(currentState.observations, taskName);
}

/** Rename non-repeated task only for the displayed day. */
function renameDailyTask(currentState, dayKey, fromName, toName) {
  renameTaskInDay(currentState.dailyTasks, dayKey, fromName, toName);
  renameTaskInDay(currentState.history, dayKey, fromName, toName);
  renameTaskNoteInDay(currentState.observations, dayKey, fromName, toName);
}

/** Remove non-repeated task only for the displayed day. */
function removeDailyTask(currentState, dayKey, taskName) {
  removeTaskInDay(currentState.dailyTasks, dayKey, taskName);
  removeTaskInDay(currentState.history, dayKey, taskName);
  removeTaskNoteInDay(currentState.observations, dayKey, taskName);
}

/** Sanitize and deduplicate task labels while keeping order. */
function dedupeTaskList(values) {
  const out = [];
  const seen = new Set();
  (Array.isArray(values) ? values : []).forEach((value) => {
    const clean = sanitizeTaskName(value);
    if (!clean || seen.has(clean)) {
      return;
    }
    seen.add(clean);
    out.push(clean);
  });
  return out;
}

/** Rename a task label inside one day list map entry. */
function renameTaskInDay(dateMap, dayKey, fromName, toName) {
  if (!dateMap || typeof dateMap !== "object" || !Array.isArray(dateMap[dayKey])) {
    return;
  }
  const renamed = dedupeTaskList(dateMap[dayKey].map((task) => (task === fromName ? toName : task)));
  if (renamed.length) {
    dateMap[dayKey] = renamed;
    return;
  }
  delete dateMap[dayKey];
}

/** Remove a task label inside one day list map entry. */
function removeTaskInDay(dateMap, dayKey, taskName) {
  if (!dateMap || typeof dateMap !== "object" || !Array.isArray(dateMap[dayKey])) {
    return;
  }
  const filtered = dedupeTaskList(dateMap[dayKey].filter((task) => task !== taskName));
  if (filtered.length) {
    dateMap[dayKey] = filtered;
    return;
  }
  delete dateMap[dayKey];
}

/** Rename a task label across all day list map entries. */
function renameTaskInAllDays(dateMap, fromName, toName) {
  if (!dateMap || typeof dateMap !== "object") {
    return;
  }
  Object.keys(dateMap).forEach((dayKey) => {
    renameTaskInDay(dateMap, dayKey, fromName, toName);
  });
}

/** Remove a task label across all day list map entries. */
function removeTaskInAllDays(dateMap, taskName) {
  if (!dateMap || typeof dateMap !== "object") {
    return;
  }
  Object.keys(dateMap).forEach((dayKey) => {
    removeTaskInDay(dateMap, dayKey, taskName);
  });
}

/** Rename one goal-note key on a specific day without losing existing note content. */
function renameTaskNoteInDay(observationMap, dayKey, fromName, toName) {
  if (!observationMap || typeof observationMap !== "object") {
    return;
  }
  const observation = observationMap[dayKey];
  if (!observation || typeof observation !== "object") {
    return;
  }
  const notes = observation.taskNotes;
  if (!notes || typeof notes !== "object" || typeof notes[fromName] !== "string") {
    return;
  }
  const previous = notes[fromName];
  delete notes[fromName];
  if (!notes[toName] && previous.trim()) {
    notes[toName] = previous.trim();
  }
}

/** Remove one goal-note key on a specific day. */
function removeTaskNoteInDay(observationMap, dayKey, taskName) {
  if (!observationMap || typeof observationMap !== "object") {
    return;
  }
  const observation = observationMap[dayKey];
  if (!observation || typeof observation !== "object" || !observation.taskNotes || typeof observation.taskNotes !== "object") {
    return;
  }
  delete observation.taskNotes[taskName];
}

/** Rename goal-note keys for all days. */
function renameTaskNoteInAllDays(observationMap, fromName, toName) {
  if (!observationMap || typeof observationMap !== "object") {
    return;
  }
  Object.keys(observationMap).forEach((dayKey) => {
    renameTaskNoteInDay(observationMap, dayKey, fromName, toName);
  });
}

/** Remove goal-note keys for all days. */
function removeTaskNoteInAllDays(observationMap, taskName) {
  if (!observationMap || typeof observationMap !== "object") {
    return;
  }
  Object.keys(observationMap).forEach((dayKey) => {
    removeTaskNoteInDay(observationMap, dayKey, taskName);
  });
}

/** Set task completion explicitly for a given date. */
function setTaskCompletion(taskName, dateKey, done, reason) {
  updateState((next) => {
    if (!next.history[dateKey]) {
      next.history[dateKey] = [];
    }
    const index = next.history[dateKey].indexOf(taskName);
    if (done && index < 0) {
      next.history[dateKey].push(taskName);
    }
    if (!done && index >= 0) {
      next.history[dateKey].splice(index, 1);
    }
    if (!next.history[dateKey].length) {
      delete next.history[dateKey];
    }
  }, reason);
}

/** Set or update daily observation entry. */
function setObservationForDay(dateKey, mutator, reason) {
  updateState((next) => {
    if (!next.observations[dateKey]) {
      next.observations[dateKey] = emptyObservation();
    }
    mutator(next.observations[dateKey]);
  }, reason);
}

/** Set or update Beck entry for target date. */
function setBeckForDay(dateKey, mutator, reason) {
  updateState((next) => {
    const entries = ensureBeckEntries(next, dateKey);
    const index = getBeckEntryCursor(dateKey, entries.length);
    if (!entries[index]) {
      entries[index] = emptyBeckEntry(dateKey);
    }
    mutator(entries[index]);
    setBeckEntryCursor(dateKey, index);
  }, reason);
}

/** Ensure Beck entries list exists for the given day. */
function ensureBeckEntries(currentState, dayKey) {
  const existing = currentState.beck[dayKey];
  if (Array.isArray(existing)) {
    return existing;
  }
  if (existing && typeof existing === "object") {
    currentState.beck[dayKey] = [existing];
    return currentState.beck[dayKey];
  }
  currentState.beck[dayKey] = [emptyBeckEntry(dayKey)];
  return currentState.beck[dayKey];
}

/** Resolve in-memory Beck entry cursor for a given day. */
function getBeckEntryCursor(dayKey, length) {
  const maxIndex = Math.max(0, length - 1);
  const raw = Number(beckEntryCursorByDay[dayKey] || 0);
  if (!Number.isFinite(raw)) {
    return 0;
  }
  return Math.max(0, Math.min(maxIndex, Math.floor(raw)));
}

/** Persist in-memory Beck entry cursor for a given day. */
function setBeckEntryCursor(dayKey, index) {
  beckEntryCursorByDay[dayKey] = Math.max(0, Math.floor(Number(index) || 0));
}

/** Bind text/date/time fields to Beck entry by property key. */
function bindBeckTextChange(element, fieldKey) {
  element.addEventListener("change", () => {
    const day = activeDateKey;
    setBeckForDay(day, (entry) => {
      entry[fieldKey] = element.value.trim ? element.value.trim() : element.value;
    }, `beck-field:${fieldKey}:${day}`);
  });
}

/** Bind range control to either observation or Beck state. */
function bindRangeField(input, valueSpan, fieldKey, target) {
  input.addEventListener("input", () => {
    valueSpan.textContent = input.value;
  });
  input.addEventListener("change", () => {
    const value = clampNumber(Number(input.value), Number(input.min || 0), Number(input.max || 100));
    const day = activeDateKey;
    if (target === "beck") {
      setBeckForDay(day, (entry) => {
        entry[fieldKey] = value;
      }, `beck-range:${fieldKey}:${day}`);
      return;
    }
    setObservationForDay(day, (entry) => {
      entry.metrics[fieldKey] = value;
      if (!entry.metricsSet || typeof entry.metricsSet !== "object") {
        entry.metricsSet = { sleep: false, social: false, isolation: false };
      }
      entry.metricsSet[fieldKey] = true;
    }, `obs-range:${fieldKey}:${day}`);
    showMessage(`${t("msg_indicator_saved")} ${t(`daily_${fieldKey}`)}`);
  });
}

/** Bind indicator range controls for daily panel. */
function bindMetricControl(rangeInput, valueSpan, metricName) {
  bindRangeField(rangeInput, valueSpan, metricName, "observation");
}

/** Parse payload as markdown, JSON app-state, or Jardin export JSON. */
function parseImportedText(text) {
  const normalizedText = typeof text === "string" ? text.replace(/^\uFEFF/, "").trim() : "";
  const parsedJson = tryParseJson(normalizedText);
  if (
    parsedJson &&
    parsedJson.appVersion === "jardin-mental" &&
    parsedJson.data &&
    parsedJson.data["@GOALS_TMP"]
  ) {
    return parseJardinMentalExport(parsedJson);
  }
  if (parsedJson && parsedJson.settings && parsedJson.tasks && parsedJson.history) {
    return normalizeState(parsedJson);
  }
  return parseMarkdownState(normalizedText);
}

/** Parse markdown into internal state schema. */
function parseMarkdownState(text) {
  const draft = cloneState(DEFAULT_STATE);
  let mode = "";
  let currentDate = "";
  let inGoalNotes = false;
  const lines = text.split(/\r?\n/);

  lines.forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) {
      return;
    }
    const themeMatch = line.match(/^theme:\s*(light|dark)\b/i);
    if (themeMatch) {
      draft.settings.theme = themeMatch[1].toLowerCase();
      return;
    }
    const uiStyleMatch = line.match(/^ui_style:\s*(classic|modern)\b/i);
    if (uiStyleMatch) {
      draft.settings.uiStyle = uiStyleMatch[1].toLowerCase();
      return;
    }
    const localeMatch = line.match(/^locale:\s*(en|fr)\b/i);
    if (localeMatch) {
      draft.settings.locale = localeMatch[1].toLowerCase();
      return;
    }
    const accentMatch = line.match(/^accent:\s*(#[0-9a-f]{6})\b/i);
    if (accentMatch) {
      draft.settings.accent = accentMatch[1].toLowerCase();
      return;
    }
    const soundscapeMatch = line.match(/^soundscape_(cafe|fire|rain|wind|storm):\s*(\d+)\b/i);
    if (soundscapeMatch) {
      const key = soundscapeMatch[1].toLowerCase();
      draft.settings.soundscape[key] = clampNumber(Number(soundscapeMatch[2]), 0, 100);
      return;
    }
    if (/^#\s+(tasks|taches)\b/i.test(line)) {
      mode = "tasks";
      currentDate = "";
      inGoalNotes = false;
      return;
    }
    if (/^#\s+(daily tasks|taches du jour|tâches du jour)\b/i.test(line)) {
      mode = "daily-tasks";
      currentDate = "";
      inGoalNotes = false;
      return;
    }
    if (/^#\s+observations\b/i.test(line)) {
      mode = "observations";
      currentDate = "";
      inGoalNotes = false;
      return;
    }
    if (/^#\s+(beck columns|colonnes de beck)\b/i.test(line)) {
      mode = "beck";
      currentDate = "";
      inGoalNotes = false;
      return;
    }
    if (/^#\s+timer sessions\b/i.test(line)) {
      mode = "timer-sessions";
      currentDate = "";
      inGoalNotes = false;
      return;
    }
    const dateMatch = line.match(/^##\s+(\d{4}-\d{2}-\d{2})$/);
    if (dateMatch) {
      currentDate = dateMatch[1];
      inGoalNotes = false;
      if (mode === "tasks" && !draft.history[currentDate]) {
        draft.history[currentDate] = [];
      }
      if (mode === "daily-tasks" && !draft.dailyTasks[currentDate]) {
        draft.dailyTasks[currentDate] = [];
      }
      if (mode === "observations" && !draft.observations[currentDate]) {
        draft.observations[currentDate] = emptyObservation();
      }
      if (mode === "beck" && !draft.beck[currentDate]) {
        draft.beck[currentDate] = [];
      }
      if (mode === "timer-sessions" && !draft.timerSessions[currentDate]) {
        draft.timerSessions[currentDate] = [];
      }
      return;
    }
    if (/^###\s+(goal notes|notes d'?objectifs)$/i.test(line) && mode === "observations" && currentDate) {
      inGoalNotes = true;
      return;
    }
    if (/^#\s+/.test(line) && !/^##\s+/.test(line)) {
      mode = "";
      currentDate = "";
      inGoalNotes = false;
      return;
    }

    const itemMatch = line.match(/^[-*]\s+(.*)$/);
    if (mode === "tasks" && itemMatch) {
      const name = sanitizeTaskName(itemMatch[1].replace(/^\[[ xX]\]\s*/, "").replace(/^●\s*/, ""));
      if (!name) {
        return;
      }
      if (currentDate) {
        draft.history[currentDate].push(name);
      } else {
        draft.tasks.push(name);
      }
      return;
    }

    if (mode === "daily-tasks" && itemMatch && currentDate) {
      const name = sanitizeTaskName(itemMatch[1].replace(/^●\s*/, ""));
      if (name) {
        draft.dailyTasks[currentDate].push(name);
      }
      return;
    }

    if (mode === "observations" && currentDate) {
      const observation = draft.observations[currentDate];
      const moodMatch = line.match(/^mood:\s*(\d+)?$/i);
      const sleepMatch = line.match(/^sleep:\s*(\d+)?$/i);
      const socialMatch = line.match(/^social:\s*(\d+)?$/i);
      const isolationMatch = line.match(/^isolation:\s*(\d+)?$/i);
      const noteMatch = line.match(/^note:\s*(.*)$/i);
      if (moodMatch) {
        observation.mood = Number.isFinite(Number(moodMatch[1])) ? clampNumber(Number(moodMatch[1]), 1, 5) : null;
        return;
      }
      if (sleepMatch) {
        observation.metrics.sleep = clampNumber(Number(sleepMatch[1]), 0, 100);
        observation.metricsSet.sleep = true;
        return;
      }
      if (socialMatch) {
        observation.metrics.social = clampNumber(Number(socialMatch[1]), 0, 100);
        observation.metricsSet.social = true;
        return;
      }
      if (isolationMatch) {
        observation.metrics.isolation = clampNumber(Number(isolationMatch[1]), 0, 100);
        observation.metricsSet.isolation = true;
        return;
      }
      if (noteMatch) {
        observation.note = parseNoteValue(noteMatch[1]);
        return;
      }
      if (inGoalNotes && itemMatch) {
        const goalMatch = itemMatch[1].match(/^(.*?)\s*::\s*(.*)$/);
        if (!goalMatch) {
          return;
        }
        const task = sanitizeTaskName(goalMatch[1]);
        const note = parseNoteValue(goalMatch[2]);
        if (task && note) {
          observation.taskNotes[task] = note;
        }
      }
      return;
    }

    if (mode === "beck" && currentDate) {
      const beckMatch = line.match(/^beck:\s*(\{.*\})$/i);
      const beckIndexedMatch = line.match(/^beck\[\d+\]:\s*(\{.*\})$/i);
      const payload = beckIndexedMatch ? beckIndexedMatch[1] : beckMatch ? beckMatch[1] : "";
      if (payload) {
        const parsedEntry = tryParseJson(payload);
        if (parsedEntry && typeof parsedEntry === "object") {
          draft.beck[currentDate].push(normalizeBeckEntry(parsedEntry, currentDate));
        }
      }
      return;
    }

    if (mode === "timer-sessions" && currentDate && itemMatch) {
      const sessionMatch = itemMatch[1].match(
        /^mode:\s*(stopwatch|countdown)\s+duration:\s*(\d+)(?:\s+startedAt:\s*(\S+))?$/i
      );
      if (!sessionMatch) {
        return;
      }
      const normalizedSession = normalizeTimerSession({
        mode: sessionMatch[1].toLowerCase(),
        durationSeconds: Number(sessionMatch[2]),
        startedAt: sessionMatch[3] || `${currentDate}T12:00:00.000Z`
      });
      if (normalizedSession) {
        draft.timerSessions[currentDate].push(normalizedSession);
      }
      return;
    }
  });
  return normalizeState(draft);
}

/** Parse Jardin export and map goals, records, and indicators. */
function parseJardinMentalExport(payload) {
  const draft = cloneState(DEFAULT_STATE);
  const goalsTmpRaw = payload.data["@GOALS_TMP"];
  const goalsTmp = typeof goalsTmpRaw === "string" ? tryParseJson(goalsTmpRaw) : goalsTmpRaw;

  const goalsData =
    goalsTmp && goalsTmp.goals && goalsTmp.goals.data && typeof goalsTmp.goals.data === "object"
      ? goalsTmp.goals.data
      : {};
  const goalsOrder =
    goalsTmp && goalsTmp.goals && Array.isArray(goalsTmp.goals.byOrder)
      ? goalsTmp.goals.byOrder
      : Object.keys(goalsData);
  goalsOrder.forEach((goalId) => {
    const goal = goalsData[goalId];
    if (goal && typeof goal.label === "string") {
      draft.tasks.push(goal.label);
    }
  });

  const records =
    goalsTmp &&
    goalsTmp.records &&
    goalsTmp.records.data &&
    typeof goalsTmp.records.data === "object"
      ? goalsTmp.records.data
      : {};
  Object.values(records).forEach((record) => {
    if (!record || !record.date || !record.goalId || !/^\d{4}-\d{2}-\d{2}$/.test(record.date)) {
      return;
    }
    const goal = goalsData[record.goalId];
    const taskName = sanitizeTaskName(goal && goal.label ? goal.label : String(record.goalId));
    if (!taskName) {
      return;
    }
    if (record.value === true) {
      if (!draft.history[record.date]) {
        draft.history[record.date] = [];
      }
      draft.history[record.date].push(taskName);
    }
    if (typeof record.comment === "string" && record.comment.trim()) {
      if (!draft.observations[record.date]) {
        draft.observations[record.date] = emptyObservation();
      }
      draft.observations[record.date].taskNotes[taskName] = record.comment.trim();
    }
  });
  parseJardinIndicators(payload.data["@INDICATEURS"], draft);
  parseJardinBeckEntries(payload.data, draft);
  return normalizeState(draft);
}

/** Parse optional Beck payloads from Jardin exports when present. */
function parseJardinBeckEntries(data, draft) {
  if (!data || typeof data !== "object") {
    return;
  }
  Object.entries(data).forEach(([key, rawValue]) => {
    if (!/^@BECK_/i.test(key) || /_LIST$/i.test(key) || /_DEFAULT$/i.test(key)) {
      return;
    }
    const parsed =
      typeof rawValue === "string"
        ? tryParseJson(rawValue)
        : rawValue && typeof rawValue === "object"
          ? rawValue
          : null;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return;
    }
    Object.entries(parsed).forEach(([day, entry]) => {
      if (!isDateKey(day) || !entry || typeof entry !== "object") {
        return;
      }
      if (!Array.isArray(draft.beck[day])) {
        draft.beck[day] = [];
      }
      draft.beck[day].push(normalizeBeckEntry(entry, day));
    });
  });
}

/** Parse Jardin indicator stream into daily observations. */
function parseJardinIndicators(rawIndicators, draft) {
  const parsed =
    typeof rawIndicators === "string"
      ? tryParseJson(rawIndicators)
      : rawIndicators && typeof rawIndicators === "object"
        ? rawIndicators
        : null;
  if (!parsed || typeof parsed !== "object") {
    return;
  }
  Object.entries(parsed).forEach(([day, dayData]) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !dayData || typeof dayData !== "object") {
      return;
    }
    const sleep = extractIndicatorValue(dayData, /qualite sommeil|qualité sommeil/i);
    const social = extractIndicatorValue(
      dayData,
      /qualite des interactions sociales|qualité des interactions sociales/i
    );
    const isolation = extractIndicatorValue(dayData, /sentiment d'isolement/i);
    const moodRaw = extractIndicatorValue(dayData, /humeur generale|humeur générale/i);
    const contextNote =
      dayData.CONTEXT && typeof dayData.CONTEXT.userComment === "string"
        ? dayData.CONTEXT.userComment.trim()
        : "";
    if (
      sleep === null &&
      social === null &&
      isolation === null &&
      moodRaw === null &&
      !contextNote
    ) {
      return;
    }
    if (!draft.observations[day]) {
      draft.observations[day] = emptyObservation();
    }
    const target = draft.observations[day];
    if (sleep !== null) {
      target.metrics.sleep = toPercent(sleep);
      target.metricsSet.sleep = true;
    }
    if (social !== null) {
      target.metrics.social = toPercent(social);
      target.metricsSet.social = true;
    }
    if (isolation !== null) {
      target.metrics.isolation = toPercent(isolation);
      target.metricsSet.isolation = true;
    }
    if (moodRaw !== null) {
      target.mood = toMoodScale(moodRaw);
    }
    if (contextNote && !target.note) {
      target.note = contextNote;
    }
  });
}

/** Convert full state into markdown format. */
function stateToMarkdown(currentState) {
  const lines = [];
  lines.push("# Mentaly Export");
  lines.push("version: 1");
  lines.push("");
  lines.push(t("md_settings"));
  lines.push(`theme: ${currentState.settings.theme}`);
  lines.push(`ui_style: ${currentState.settings.uiStyle}`);
  lines.push(`locale: ${currentState.settings.locale}`);
  if (sanitizeHexColor(currentState.settings.accent || "")) {
    lines.push(`accent: ${sanitizeHexColor(currentState.settings.accent)}`);
  }
  const soundscape = getSoundscapeLevels(currentState);
  SOUNDSCAPE_KEYS.forEach((key) => {
    lines.push(`soundscape_${key}: ${soundscape[key]}`);
  });
  lines.push("");
  lines.push(t("md_tasks"));
  currentState.tasks.forEach((task) => {
    lines.push(`- ${task}`);
  });
  Object.keys(currentState.history).sort().forEach((day) => {
    lines.push("");
    lines.push(`## ${day}`);
    currentState.history[day].forEach((task) => lines.push(`- ${task}`));
  });

  lines.push("");
  lines.push(t("md_daily_tasks"));
  Object.keys(currentState.dailyTasks).sort().forEach((day) => {
    lines.push("");
    lines.push(`## ${day}`);
    currentState.dailyTasks[day].forEach((task) => lines.push(`- ${task}`));
  });

  lines.push("");
  lines.push(t("md_observations"));
  Object.keys(currentState.observations).sort().forEach((day) => {
    const obs = currentState.observations[day];
    lines.push("");
    lines.push(`## ${day}`);
    lines.push(`mood: ${obs.mood === null ? "" : obs.mood}`);
    lines.push(`sleep: ${obs.metrics.sleep}`);
    lines.push(`social: ${obs.metrics.social}`);
    lines.push(`isolation: ${obs.metrics.isolation}`);
    lines.push(`note: ${JSON.stringify(obs.note || "")}`);
    lines.push(t("md_goal_notes"));
    Object.entries(obs.taskNotes).forEach(([task, note]) => {
      lines.push(`- ${task} :: ${JSON.stringify(note)}`);
    });
  });

  lines.push("");
  lines.push(t("md_beck"));
  Object.keys(currentState.beck).sort().forEach((day) => {
    lines.push("");
    lines.push(`## ${day}`);
    const entries = normalizeBeckEntries(currentState.beck[day], day);
    entries.forEach((entry, index) => {
      lines.push(`beck[${index + 1}]: ${JSON.stringify(entry)}`);
    });
  });

  lines.push("");
  lines.push(t("md_timer_sessions"));
  Object.keys(currentState.timerSessions).sort().forEach((day) => {
    lines.push("");
    lines.push(`## ${day}`);
    currentState.timerSessions[day].forEach((session) => {
      lines.push(
        `- mode:${session.mode} duration:${session.durationSeconds} startedAt:${session.startedAt}`
      );
    });
  });
  lines.push("");
  return lines.join("\n");
}

/** Merge imported data without deleting existing state content. */
function mergeStateAppend(currentState, importedState) {
  const base = normalizeState(currentState);
  const incoming = normalizeState(importedState);
  const merged = cloneState(base);

  if (merged.settings.theme === "light" && incoming.settings.theme === "dark") {
    merged.settings.theme = "dark";
  }
  if (merged.settings.uiStyle === "classic" && incoming.settings.uiStyle === "modern") {
    merged.settings.uiStyle = "modern";
  }
  if (merged.settings.locale !== "fr" && incoming.settings.locale === "fr") {
    merged.settings.locale = "fr";
  }
  if (!sanitizeHexColor(merged.settings.accent || "")) {
    merged.settings.accent = sanitizeHexColor(incoming.settings.accent || "");
  }
  const mergedSoundscape = getSoundscapeLevels(merged);
  const incomingSoundscape = getSoundscapeLevels(incoming);
  SOUNDSCAPE_KEYS.forEach((key) => {
    mergedSoundscape[key] = Math.max(mergedSoundscape[key], incomingSoundscape[key]);
  });
  merged.settings.soundscape = mergedSoundscape;

  const taskSet = new Set(merged.tasks);
  incoming.tasks.forEach((task) => {
    if (!taskSet.has(task)) {
      taskSet.add(task);
      merged.tasks.push(task);
    }
  });

  Object.entries(incoming.dailyTasks).forEach(([day, tasks]) => {
    const existing = Array.isArray(merged.dailyTasks[day]) ? merged.dailyTasks[day].slice() : [];
    const seen = new Set(existing);
    tasks.forEach((task) => {
      if (seen.has(task)) {
        return;
      }
      seen.add(task);
      existing.push(task);
    });
    if (existing.length) {
      merged.dailyTasks[day] = existing;
    }
  });

  Object.entries(incoming.history).forEach(([day, tasks]) => {
    const existingTasks = Array.isArray(merged.history[day]) ? merged.history[day].slice() : [];
    const dayTaskSet = new Set(existingTasks);
    tasks.forEach((task) => {
      if (!dayTaskSet.has(task)) {
        dayTaskSet.add(task);
        existingTasks.push(task);
      }
    });
    if (existingTasks.length) {
      merged.history[day] = existingTasks;
    }
  });

  Object.entries(incoming.observations).forEach(([day, entry]) => {
    if (!merged.observations[day]) {
      merged.observations[day] = cloneState(entry);
      return;
    }
    merged.observations[day] = mergeObservationAppend(merged.observations[day], entry);
  });

  Object.entries(incoming.beck).forEach(([day, entry]) => {
    if (!merged.beck[day]) {
      merged.beck[day] = normalizeBeckEntries(entry, day);
      return;
    }
    merged.beck[day] = mergeBeckEntriesAppend(merged.beck[day], entry, day);
  });

  Object.entries(incoming.timerSessions).forEach(([day, sessions]) => {
    const existing = Array.isArray(merged.timerSessions[day]) ? merged.timerSessions[day].slice() : [];
    const seen = new Set(existing.map((session) => timerSessionKey(session)));
    sessions.forEach((session) => {
      const normalizedSession = normalizeTimerSession(session);
      if (!normalizedSession) {
        return;
      }
      const key = timerSessionKey(normalizedSession);
      if (seen.has(key)) {
        return;
      }
      seen.add(key);
      existing.push(normalizedSession);
    });
    if (existing.length) {
      merged.timerSessions[day] = existing;
    }
  });

  return normalizeState(merged);
}

/** Merge two observation entries by appending non-destructive values. */
function mergeObservationAppend(currentEntry, importedEntry) {
  const merged = normalizeObservation(currentEntry, () => {});
  const incoming = normalizeObservation(importedEntry, () => {});

  if (merged.mood === null && incoming.mood !== null) {
    merged.mood = incoming.mood;
  }
  if (!merged.metricsSet.sleep && incoming.metricsSet.sleep) {
    merged.metrics.sleep = incoming.metrics.sleep;
    merged.metricsSet.sleep = true;
  }
  if (!merged.metricsSet.social && incoming.metricsSet.social) {
    merged.metrics.social = incoming.metrics.social;
    merged.metricsSet.social = true;
  }
  if (!merged.metricsSet.isolation && incoming.metricsSet.isolation) {
    merged.metrics.isolation = incoming.metrics.isolation;
    merged.metricsSet.isolation = true;
  }
  merged.note = appendDistinctText(merged.note, incoming.note);

  Object.entries(incoming.taskNotes).forEach(([task, note]) => {
    if (!merged.taskNotes[task]) {
      merged.taskNotes[task] = note;
      return;
    }
    merged.taskNotes[task] = appendDistinctText(merged.taskNotes[task], note);
  });

  return merged;
}

/** Merge Beck daily entries as append-only list with deduplication. */
function mergeBeckEntriesAppend(baseEntries, incomingEntries, dayKey) {
  const existing = normalizeBeckEntries(baseEntries, dayKey);
  const added = normalizeBeckEntries(incomingEntries, dayKey);
  const merged = existing.slice();
  const seen = new Set(existing.map((entry) => beckEntryKey(entry, dayKey)));
  added.forEach((entry) => {
    const key = beckEntryKey(entry, dayKey);
    if (seen.has(key)) {
      return;
    }
    seen.add(key);
    merged.push(entry);
  });
  return merged;
}

/** Build stable deduplication key for a Beck entry. */
function beckEntryKey(entry, dayKey) {
  return JSON.stringify(normalizeBeckEntry(entry, dayKey));
}

/** Build stable deduplication key for a timer session. */
function timerSessionKey(session) {
  const clean = normalizeTimerSession(session);
  if (!clean) {
    return "";
  }
  return `${clean.mode}|${clean.startedAt}|${clean.durationSeconds}`;
}

/** Append imported text only when it adds new information. */
function appendDistinctText(currentText, importedText) {
  const current = sanitizeText(currentText);
  const incoming = sanitizeText(importedText);
  if (!incoming) {
    return current;
  }
  if (!current) {
    return incoming;
  }
  if (current === incoming || current.includes(incoming)) {
    return current;
  }
  if (incoming.includes(current)) {
    return incoming;
  }
  return `${current}\n\n${incoming}`;
}

/** Normalize unknown payloads into strict app schema. */
function normalizeState(input) {
  const normalized = cloneState(DEFAULT_STATE);
  const seenTasks = new Set();
  if (input && input.settings && input.settings.theme === "dark") {
    normalized.settings.theme = "dark";
  }
  if (input && input.settings && input.settings.uiStyle === "modern") {
    normalized.settings.uiStyle = "modern";
  }
  if (input && input.settings && (input.settings.locale === "fr" || input.settings.locale === "en")) {
    normalized.settings.locale = input.settings.locale;
  }
  if (input && input.settings && typeof input.settings.accent === "string") {
    normalized.settings.accent = sanitizeHexColor(input.settings.accent);
  }
  if (input && input.settings && input.settings.soundscape && typeof input.settings.soundscape === "object") {
    SOUNDSCAPE_KEYS.forEach((key) => {
      normalized.settings.soundscape[key] = clampNumber(Number(input.settings.soundscape[key]), 0, 100);
    });
  }

  const addTask = (candidate) => {
    const clean = sanitizeTaskName(candidate);
    if (!clean || seenTasks.has(clean)) {
      return;
    }
    seenTasks.add(clean);
    normalized.tasks.push(clean);
  };
  if (input && Array.isArray(input.tasks)) {
    input.tasks.forEach(addTask);
  }
  if (input && input.history && typeof input.history === "object") {
    Object.entries(input.history).forEach(([day, values]) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !Array.isArray(values)) {
        return;
      }
      const dedup = [];
      const set = new Set();
      values.forEach((task) => {
        const clean = sanitizeTaskName(task);
        if (!clean || set.has(clean)) {
          return;
        }
        set.add(clean);
        dedup.push(clean);
        addTask(clean);
      });
      if (dedup.length) {
        normalized.history[day] = dedup;
      }
    });
  }
  if (input && input.dailyTasks && typeof input.dailyTasks === "object") {
    Object.entries(input.dailyTasks).forEach(([day, values]) => {
      if (!isDateKey(day) || !Array.isArray(values)) {
        return;
      }
      const dedup = [];
      const seen = new Set();
      values.forEach((task) => {
        const clean = sanitizeTaskName(task);
        if (!clean || seen.has(clean)) {
          return;
        }
        seen.add(clean);
        dedup.push(clean);
      });
      if (dedup.length) {
        normalized.dailyTasks[day] = dedup;
      }
    });
  }
  if (input && input.observations && typeof input.observations === "object") {
    Object.entries(input.observations).forEach(([day, entry]) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !entry || typeof entry !== "object") {
        return;
      }
      const cleanObservation = normalizeObservation(entry, addTask);
      if (observationHasContent(cleanObservation)) {
        normalized.observations[day] = cleanObservation;
      }
    });
  }
  if (input && input.beck && typeof input.beck === "object") {
    Object.entries(input.beck).forEach(([day, entry]) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !entry || typeof entry !== "object") {
        return;
      }
      const entries = normalizeBeckEntries(entry, day);
      if (entries.length) {
        normalized.beck[day] = entries;
      }
    });
  }
  if (input && input.timerSessions && typeof input.timerSessions === "object") {
    Object.entries(input.timerSessions).forEach(([day, sessions]) => {
      if (!isDateKey(day) || !Array.isArray(sessions)) {
        return;
      }
      const cleanSessions = sessions
        .map((session) => normalizeTimerSession(session))
        .filter((session) => session !== null);
      if (cleanSessions.length) {
        normalized.timerSessions[day] = cleanSessions;
      }
    });
  }
  return normalized;
}

/** Normalize single observation entry. */
function normalizeObservation(entry, addTask) {
  return Shared.normalizeObservation(entry, { addTask, sanitizeTaskName });
}

/** Normalize Beck entry payload. */
function normalizeBeckEntry(entry, dayKey) {
  return Shared.normalizeBeckEntry(entry, dayKey, { nowTime });
}

/** Normalize Beck daily payload as array of entries. */
function normalizeBeckEntries(entryOrEntries, dayKey) {
  return Shared.normalizeBeckEntries(entryOrEntries, dayKey, { nowTime });
}

/** Normalize timer session payload. */
function normalizeTimerSession(session) {
  return Shared.normalizeTimerSession(session);
}

/** Read state from localStorage and normalize fallback. */
function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return cloneState(DEFAULT_STATE);
    }
    return normalizeState(JSON.parse(raw));
  } catch (error) {
    console.warn("State load failed, using defaults.", error);
    return cloneState(DEFAULT_STATE);
  }
}

/** Persist state into localStorage. */
function saveState(currentState) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentState));
}

/** Apply runtime accent override while keeping readable contrast. */
function applyAccent(accentInput, theme) {
  Shared.applyAccent(accentInput, theme, document.documentElement, DEFAULT_ACCENT_BY_THEME);
}

/** Apply current theme to html data attribute. */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
}

/** Apply current UI style to html data attribute. */
function applyUiStyle(uiStyle) {
  document.documentElement.setAttribute("data-ui", uiStyle === "modern" ? "modern" : "classic");
}

/** Resolve observation for date with stable defaults. */
function getObservationForDay(currentState, dayKey) {
  const found = currentState.observations[dayKey];
  return found ? normalizeObservation(found, () => {}) : emptyObservation();
}

/** Resolve Beck entry for date with stable defaults. */
function getBeckEntry(currentState, dayKey) {
  const entries = getBeckEntriesForDay(currentState, dayKey);
  if (!entries.length) {
    return emptyBeckEntry(dayKey);
  }
  return entries[getBeckEntryCursor(dayKey, entries.length)];
}

/** Resolve Beck entries list for date with normalized schema. */
function getBeckEntriesForDay(currentState, dayKey) {
  const found = currentState.beck[dayKey];
  if (!found) {
    return [];
  }
  if (Array.isArray(found)) {
    return found.map((entry) => normalizeBeckEntry(entry, dayKey));
  }
  if (typeof found === "object") {
    return [normalizeBeckEntry(found, dayKey)];
  }
  return [];
}

/** Create empty observation defaults. */
function emptyObservation() {
  return Shared.emptyObservation();
}

/** Create empty Beck entry defaults. */
function emptyBeckEntry(dayKey) {
  return {
    step: 1,
    whenDate: dayKey,
    whenTime: nowTime(),
    situationText: "",
    whereSelected: [],
    whereCustom: [],
    whoSelected: [],
    whoCustom: [],
    primaryEmotion: "",
    secondaryEmotions: [],
    emotionCustom: [],
    emotionIntensity: 0,
    thoughtText: "",
    thoughtBelief: 0,
    memoryText: "",
    behaviorText: "",
    resultsText: "",
    entourageText: "",
    forText: "",
    againstText: "",
    nuancedText: "",
    beliefNow: 0
  };
}

/** Check if observation has meaningful content. */
function observationHasContent(observation) {
  return Shared.observationHasContent(observation);
}

/** Build where tokens from defaults + custom options. */
function buildWhereTokens(entry) {
  return [
    ...BECK_WHERE_DEFAULT.map((id) => ({ id, label: t(`beck_where_${id}`) })),
    ...entry.whereCustom.map((item) => ({ id: item.id, label: item.label }))
  ];
}

/** Build who tokens from defaults + custom options. */
function buildWhoTokens(entry) {
  const fixed = BECK_WHO_DEFAULT.map((id) => ({
    id,
    label: t(`beck_who_${id}`) === `beck_who_${id}` ? id.charAt(0).toUpperCase() + id.slice(1) : t(`beck_who_${id}`)
  }));
  return [...fixed, ...entry.whoCustom.map((item) => ({ id: item.id, label: item.label }))];
}

/** Build emotion tokens from defaults + custom options. */
function buildEmotionTokens(entry) {
  return [
    ...BECK_EMOTION_DEFAULT.map((id) => ({ id, label: t(`beck_emotion_${id}`) })),
    ...entry.emotionCustom.map((item) => ({ id: item.id, label: item.label }))
  ];
}

/** Resolve token from a click event target. */
function getTokenFromEvent(event) {
  const button = event.target.closest("button[data-token]");
  return button ? button.getAttribute("data-token") : "";
}

/** Toggle value in array, with optional force add. */
function toggleInArray(values, token, forceAdd = false) {
  const list = Array.isArray(values) ? values.slice() : [];
  const index = list.indexOf(token);
  if (index >= 0 && !forceAdd) {
    list.splice(index, 1);
    return list;
  }
  if (index < 0) {
    list.push(token);
  }
  return list;
}

/** Read and clamp soundscape levels from state settings. */
function getSoundscapeLevels(currentState) {
  const source =
    currentState &&
    currentState.settings &&
    currentState.settings.soundscape &&
    typeof currentState.settings.soundscape === "object"
      ? currentState.settings.soundscape
      : {};
  const levels = {};
  SOUNDSCAPE_KEYS.forEach((key) => {
    levels[key] = clampNumber(Number(source[key]), 0, 100);
  });
  return levels;
}

/** Parse note values that may be JSON encoded strings. */
function parseNoteValue(rawValue) {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return "";
  }
  if ((trimmed.startsWith("\"") && trimmed.endsWith("\"")) || trimmed === "null") {
    const parsed = tryParseJson(trimmed);
    return typeof parsed === "string" ? parsed : "";
  }
  return trimmed;
}

/** Extract indicator value by regex from Jardin payload day entries. */
function extractIndicatorValue(dayData, nameRegex) {
  const entries = Object.values(dayData);
  for (let i = 0; i < entries.length; i += 1) {
    const entry = entries[i];
    if (!entry || typeof entry !== "object" || !entry._indicateur) {
      continue;
    }
    const name = String(entry._indicateur.name || "");
    if (nameRegex.test(name) && Number.isFinite(entry.value)) {
      return Number(entry.value);
    }
  }
  return null;
}

/** Update export link with current markdown snapshot. */
function updateExportLink() {
  const markdown = stateToMarkdown(state);
  if (exportUrl) {
    URL.revokeObjectURL(exportUrl);
  }
  const blob = new Blob([markdown], { type: "text/markdown" });
  exportUrl = URL.createObjectURL(blob);
  dom.exportMd.href = exportUrl;
  dom.exportMd.download = `task-tracker-${todayKey()}.md`;
}

/** Resolve current locale translation key with fallback. */
function t(key) {
  const locale = state.settings.locale === "fr" ? "fr" : "en";
  return TRANSLATIONS[locale][key] || TRANSLATIONS.en[key] || key;
}

/** Resolve BCP-47 tag for current locale. */
function localeTag() {
  return state.settings.locale === "fr" ? "fr-FR" : "en-US";
}

/** Convert indicator values into percent range. */
function toPercent(value) {
  if (!Number.isFinite(value)) {
    return 50;
  }
  if (value >= 0 && value <= 1) {
    return clampNumber(Math.round(value * 100), 0, 100);
  }
  return clampNumber(Math.round(value), 0, 100);
}

/** Map mood scales into 1..5 range. */
function toMoodScale(value) {
  if (!Number.isFinite(value)) {
    return null;
  }
  if (value >= 1 && value <= 5) {
    return clampNumber(Math.round(value), 1, 5);
  }
  if (value >= 0 && value <= 4) {
    return clampNumber(Math.round(value) + 1, 1, 5);
  }
  if (value >= 0 && value <= 1) {
    return clampNumber(Math.round(value * 4) + 1, 1, 5);
  }
  return null;
}

/** Generate a random accent that remains legible for the current theme. */
function generateRandomAccentHex(theme) {
  const isDark = theme === "dark";
  for (let i = 0; i < 28; i += 1) {
    const hue = Math.floor(Math.random() * 360);
    const saturation = isDark ? 72 : 78;
    const lightness = isDark
      ? 62 + Math.floor(Math.random() * 10)
      : 42 + Math.floor(Math.random() * 13);
    const rgb = hslToRgb(hue, saturation / 100, lightness / 100);
    const contrastWithPage = contrastRatio(
      rgb,
      isDark ? hexToRgb("#090b10") : hexToRgb("#ffffff")
    );
    if (contrastWithPage >= 2.7) {
      return rgbToHex(rgb);
    }
  }
  return DEFAULT_ACCENT_BY_THEME[isDark ? "dark" : "light"].accent;
}

/** Keep only strict #RRGGBB values for persisted accent data. */
function sanitizeHexColor(value) {
  return Shared.sanitizeHexColor(value);
}

/** Convert hex color to RGB object. */
function hexToRgb(hex) {
  return Shared.hexToRgb(hex);
}

/** Convert RGB object to hex string. */
function rgbToHex(rgb) {
  return Shared.rgbToHex(rgb);
}

/** Convert HSL components to RGB. */
function hslToRgb(h, s, l) {
  const hue = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (hue < 60) {
    r = c; g = x;
  } else if (hue < 120) {
    r = x; g = c;
  } else if (hue < 180) {
    g = c; b = x;
  } else if (hue < 240) {
    g = x; b = c;
  } else if (hue < 300) {
    r = x; b = c;
  } else {
    r = c; b = x;
  }
  return {
    r: (r + m) * 255,
    g: (g + m) * 255,
    b: (b + m) * 255
  };
}

/** Compute WCAG contrast ratio between two RGB colors. */
function contrastRatio(rgbA, rgbB) {
  return Shared.contrastRatio(rgbA, rgbB);
}

/** Clamp numeric values within min/max range. */
function clampNumber(value, min, max) {
  return Shared.clampNumber(value, min, max);
}

/** Format seconds as HH:MM:SS. */
function formatDuration(totalSeconds) {
  return Shared.formatDuration(totalSeconds);
}

/** Read countdown slider seconds and clamp to allowed range. */
function getCountdownSliderSeconds() {
  const raw = Number(dom.timerCountdownSlider.value);
  const sliderMax = Number(dom.timerCountdownSlider.max) || TIMER_COUNTDOWN_MAX_SECONDS;
  return clampNumber(raw, 0, sliderMax);
}

/** Render formatted slider duration text and aria value. */
function renderCountdownValue(seconds) {
  const safeSeconds = clampNumber(seconds, 0, TIMER_COUNTDOWN_MAX_SECONDS);
  const formatted = formatDuration(safeSeconds);
  dom.timerCountdownValue.textContent = formatted;
  dom.timerCountdownSlider.setAttribute("aria-valuetext", formatted);
}

/** Format Date object as YYYY-MM-DD. */
function formatDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Parse YYYY-MM-DD into local Date instance. */
function dateFromKey(dateKey) {
  return Shared.dateFromKey(dateKey);
}

/** Return copy of date shifted by number of days. */
function addDays(date, delta) {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  next.setDate(next.getDate() + delta);
  return next;
}

/** Return today's date key. */
function todayKey() {
  return formatDateKey(new Date());
}

/** Return current local time HH:MM. */
function nowTime() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

/** Return first day of month for date cursor. */
function firstDayOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

/** Validate date key format. */
function isDateKey(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

/** Normalize time value in HH:MM format. */
function normalizeTime(value) {
  return Shared.normalizeTime(value);
}

/** Safe JSON parse with null fallback. */
function tryParseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

/** Normalize user-provided labels and text. */
function sanitizeTaskName(value) {
  if (typeof value !== "string") {
    return "";
  }
  return value.replace(/\s+/g, " ").trim();
}

/** Normalize free text values. */
function sanitizeText(value) {
  return typeof value === "string" ? value.trim() : "";
}

/** Deep clone JSON-compatible data. */
function cloneState(value) {
  return JSON.parse(JSON.stringify(value));
}

/** Show feedback message for import/export interactions. */
function showMessage(message, isError = false) {
  dom.message.textContent = message;
  dom.message.style.color = isError ? "crimson" : "";
}

/** Conditional debug output for development sessions. */
function debugLog(...args) {
  if (!DEBUG) {
    return;
  }
  console.log(...args);
}
