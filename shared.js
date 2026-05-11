(function attachMentalyShared(global) {
  const DEFAULT_ACCENT_BY_THEME = Object.freeze({
    light: { accent: "#2c63f6", accentStrong: "#194dd8", onAccent: "#ffffff", link: "#1d4ed8" },
    dark: { accent: "#8ea8ff", accentStrong: "#6f90ff", onAccent: "#0b1530", link: "#98b4ff" }
  });

  function clampNumber(value, min, max) {
    if (!Number.isFinite(value)) {
      return min;
    }
    return Math.max(min, Math.min(max, Math.round(value)));
  }

  function sanitizeHexColor(value) {
    if (typeof value !== "string") {
      return "";
    }
    const match = value.trim().match(/^#([0-9a-f]{6})$/i);
    return match ? `#${match[1].toLowerCase()}` : "";
  }

  function hexToRgb(hex) {
    const clean = sanitizeHexColor(hex);
    if (!clean) {
      return null;
    }
    const value = clean.slice(1);
    return {
      r: parseInt(value.slice(0, 2), 16),
      g: parseInt(value.slice(2, 4), 16),
      b: parseInt(value.slice(4, 6), 16)
    };
  }

  function rgbToHex(rgb) {
    const clampRgb = (n) => Math.max(0, Math.min(255, Math.round(Number(n) || 0)));
    return `#${[clampRgb(rgb.r), clampRgb(rgb.g), clampRgb(rgb.b)].map((n) => n.toString(16).padStart(2, "0")).join("")}`;
  }

  function mixRgb(source, target, t) {
    const ratio = Math.max(0, Math.min(1, Number(t) || 0));
    return {
      r: source.r + (target.r - source.r) * ratio,
      g: source.g + (target.g - source.g) * ratio,
      b: source.b + (target.b - source.b) * ratio
    };
  }

  function relativeLuminance(rgb) {
    const toLinear = (value) => {
      const channel = (Number(value) || 0) / 255;
      return channel <= 0.03928
        ? channel / 12.92
        : ((channel + 0.055) / 1.055) ** 2.4;
    };
    const r = toLinear(rgb.r);
    const g = toLinear(rgb.g);
    const b = toLinear(rgb.b);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function contrastRatio(rgbA, rgbB) {
    const lumA = relativeLuminance(rgbA);
    const lumB = relativeLuminance(rgbB);
    const lighter = Math.max(lumA, lumB);
    const darker = Math.min(lumA, lumB);
    return (lighter + 0.05) / (darker + 0.05);
  }

  function pickReadableTextColor(rgb) {
    const white = { r: 255, g: 255, b: 255 };
    const dark = { r: 11, g: 21, b: 48 };
    const whiteRatio = contrastRatio(rgb, white);
    const darkRatio = contrastRatio(rgb, dark);
    return whiteRatio >= darkRatio ? "#ffffff" : "#0b1530";
  }

  function buildAccentPalette(accentHex, theme, defaults) {
    const paletteDefaults = defaults || DEFAULT_ACCENT_BY_THEME;
    const themeKey = theme === "dark" ? "dark" : "light";
    const base = hexToRgb(accentHex);
    if (!base) {
      return paletteDefaults[themeKey];
    }
    const strongRgb = themeKey === "dark"
      ? mixRgb(base, { r: 0, g: 0, b: 0 }, 0.16)
      : mixRgb(base, { r: 0, g: 0, b: 0 }, 0.22);
    const linkRgb = themeKey === "dark"
      ? mixRgb(base, { r: 255, g: 255, b: 255 }, 0.12)
      : mixRgb(base, { r: 0, g: 0, b: 0 }, 0.12);
    return {
      accent: rgbToHex(base),
      accentStrong: rgbToHex(strongRgb),
      onAccent: pickReadableTextColor(base),
      link: rgbToHex(linkRgb)
    };
  }

  function applyAccent(accentInput, theme, rootElement, defaults) {
    const root = rootElement || (global.document ? global.document.documentElement : null);
    if (!root || !root.style) {
      return;
    }
    const accent = sanitizeHexColor(accentInput);
    if (!accent) {
      root.style.removeProperty("--accent");
      root.style.removeProperty("--accent-strong");
      root.style.removeProperty("--on-accent");
      root.style.removeProperty("--link");
      return;
    }
    const palette = buildAccentPalette(accent, theme === "dark" ? "dark" : "light", defaults);
    root.style.setProperty("--accent", palette.accent);
    root.style.setProperty("--accent-strong", palette.accentStrong);
    root.style.setProperty("--on-accent", palette.onAccent);
    root.style.setProperty("--link", palette.link);
  }

  function isDateKey(value) {
    return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
  }

  function dateFromKey(dateKey) {
    if (!isDateKey(dateKey)) {
      return null;
    }
    const [year, month, day] = dateKey.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  function normalizeTime(value) {
    if (typeof value !== "string" || !/^\d{2}:\d{2}$/.test(value)) {
      return "12:00";
    }
    return value;
  }

  function formatDuration(totalSeconds) {
    const safe = clampNumber(Number(totalSeconds), 0, 86400);
    const hours = Math.floor(safe / 3600);
    const minutes = Math.floor((safe % 3600) / 60);
    const seconds = safe % 60;
    return [hours, minutes, seconds].map((value) => String(value).padStart(2, "0")).join(":");
  }

  function sanitizeText(value) {
    return typeof value === "string" ? value.trim() : "";
  }

  function emptyObservation() {
    return {
      mood: null,
      metrics: { sleep: 50, social: 50, isolation: 50 },
      metricsSet: { sleep: false, social: false, isolation: false },
      note: "",
      taskNotes: {}
    };
  }

  function normalizeObservation(entry, options) {
    const opts = options && typeof options === "object" ? options : {};
    const addTask = typeof opts.addTask === "function" ? opts.addTask : () => {};
    const sanitizeTaskName = typeof opts.sanitizeTaskName === "function"
      ? opts.sanitizeTaskName
      : (value) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "");
    const clean = emptyObservation();
    const source = entry && typeof entry === "object" ? entry : {};
    if (Number.isFinite(source.mood)) {
      clean.mood = clampNumber(Number(source.mood), 1, 5);
    }
    if (source.metrics && typeof source.metrics === "object") {
      clean.metrics.sleep = clampNumber(Number(source.metrics.sleep), 0, 100);
      clean.metrics.social = clampNumber(Number(source.metrics.social), 0, 100);
      clean.metrics.isolation = clampNumber(Number(source.metrics.isolation), 0, 100);
    }
    const metricsSetInput =
      source.metricsSet && typeof source.metricsSet === "object"
        ? source.metricsSet
        : null;
    ["sleep", "social", "isolation"].forEach((key) => {
      if (metricsSetInput && typeof metricsSetInput[key] === "boolean") {
        clean.metricsSet[key] = metricsSetInput[key];
        return;
      }
      if (source.metrics && Object.prototype.hasOwnProperty.call(source.metrics, key)) {
        clean.metricsSet[key] = clean.metrics[key] !== 50;
      }
    });
    if (typeof source.note === "string") {
      clean.note = source.note.trim();
    }
    if (source.taskNotes && typeof source.taskNotes === "object") {
      Object.entries(source.taskNotes).forEach(([task, note]) => {
        const taskName = sanitizeTaskName(task);
        if (!taskName || typeof note !== "string" || !note.trim()) {
          return;
        }
        addTask(taskName);
        clean.taskNotes[taskName] = note.trim();
      });
    }
    return clean;
  }

  function observationHasContent(observation) {
    const metricsSet = observation && observation.metricsSet ? observation.metricsSet : {};
    return (
      observation.mood !== null ||
      Boolean(observation.note && observation.note.trim()) ||
      Object.keys(observation.taskNotes || {}).length > 0 ||
      Boolean(metricsSet.sleep || metricsSet.social || metricsSet.isolation) ||
      observation.metrics.sleep !== 50 ||
      observation.metrics.social !== 50 ||
      observation.metrics.isolation !== 50
    );
  }

  function emptyBeckEntry(dayKey, options) {
    const opts = options && typeof options === "object" ? options : {};
    const nowTime = typeof opts.nowTime === "function" ? opts.nowTime : () => "12:00";
    return {
      step: 1,
      whenDate: dayKey,
      whenTime: normalizeTime(nowTime()),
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

  function normalizeTokenList(values) {
    if (!Array.isArray(values)) {
      return [];
    }
    const seen = new Set();
    const clean = [];
    values.forEach((value) => {
      if (typeof value !== "string" || !value.trim() || seen.has(value)) {
        return;
      }
      seen.add(value);
      clean.push(value);
    });
    return clean;
  }

  function normalizeCustomList(values) {
    if (!Array.isArray(values)) {
      return [];
    }
    const clean = [];
    values.forEach((item) => {
      if (!item || typeof item !== "object") {
        return;
      }
      const id = typeof item.id === "string" ? item.id : "";
      const label = typeof item.label === "string" ? item.label.replace(/\s+/g, " ").trim() : "";
      if (!id || !label) {
        return;
      }
      clean.push({ id, label });
    });
    return clean;
  }

  function normalizeBeckEntry(entry, dayKey, options) {
    const opts = options && typeof options === "object" ? options : {};
    const nowTime = typeof opts.nowTime === "function" ? opts.nowTime : () => "12:00";
    const source = entry && typeof entry === "object" ? entry : {};
    const clean = emptyBeckEntry(dayKey, { nowTime });
    clean.step = clampNumber(Number(source.step || 1), 1, 5);
    clean.whenDate = isDateKey(source.whenDate) ? source.whenDate : dayKey;
    clean.whenTime = normalizeTime(source.whenTime);
    clean.situationText = sanitizeText(source.situationText);
    clean.whereSelected = normalizeTokenList(source.whereSelected);
    clean.whereCustom = normalizeCustomList(source.whereCustom);
    clean.whoSelected = normalizeTokenList(source.whoSelected);
    clean.whoCustom = normalizeCustomList(source.whoCustom);
    clean.primaryEmotion = typeof source.primaryEmotion === "string" ? source.primaryEmotion : "";
    clean.secondaryEmotions = normalizeTokenList(source.secondaryEmotions);
    clean.emotionCustom = normalizeCustomList(source.emotionCustom);
    clean.emotionIntensity = clampNumber(Number(source.emotionIntensity), 0, 10);
    clean.thoughtText = sanitizeText(source.thoughtText);
    clean.thoughtBelief = clampNumber(Number(source.thoughtBelief), 0, 10);
    clean.memoryText = sanitizeText(source.memoryText);
    clean.behaviorText = sanitizeText(source.behaviorText);
    clean.resultsText = sanitizeText(source.resultsText);
    clean.entourageText = sanitizeText(source.entourageText);
    clean.forText = sanitizeText(source.forText);
    clean.againstText = sanitizeText(source.againstText);
    clean.nuancedText = sanitizeText(source.nuancedText);
    clean.beliefNow = clampNumber(Number(source.beliefNow), 0, 10);
    return clean;
  }

  function normalizeBeckEntries(entryOrEntries, dayKey, options) {
    const list = Array.isArray(entryOrEntries) ? entryOrEntries : [entryOrEntries];
    return list
      .filter((entry) => entry && typeof entry === "object")
      .map((entry) => normalizeBeckEntry(entry, dayKey, options));
  }

  function normalizeTimerSession(session) {
    if (!session || typeof session !== "object") {
      return null;
    }
    const mode = session.mode === "countdown" ? "countdown" : session.mode === "stopwatch" ? "stopwatch" : "";
    const durationSeconds = clampNumber(Number(session.durationSeconds), 0, 86400);
    if (!mode || durationSeconds <= 0) {
      return null;
    }
    const startedAt = typeof session.startedAt === "string" ? session.startedAt : new Date().toISOString();
    return { mode, durationSeconds, startedAt };
  }

  global.MentalyShared = Object.freeze({
    DEFAULT_ACCENT_BY_THEME,
    clampNumber,
    sanitizeHexColor,
    hexToRgb,
    rgbToHex,
    mixRgb,
    relativeLuminance,
    contrastRatio,
    pickReadableTextColor,
    buildAccentPalette,
    applyAccent,
    isDateKey,
    dateFromKey,
    normalizeTime,
    formatDuration,
    sanitizeText,
    emptyObservation,
    normalizeObservation,
    observationHasContent,
    emptyBeckEntry,
    normalizeTokenList,
    normalizeCustomList,
    normalizeBeckEntry,
    normalizeBeckEntries,
    normalizeTimerSession
  });
})(typeof window !== "undefined" ? window : globalThis);
