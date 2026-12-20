// Tên tiếng Việt dùng để hiển thị; dữ liệu gốc vẫn lấy từ index.json.
const topicTranslations = {
  Family: "Gia đình",
  School: "Trường học",
  Work: "Công việc",
  Jobs: "Nghề nghiệp",
  "Food & Drinks": "Đồ ăn & thức uống",
  Travel: "Du lịch",
  Shopping: "Mua sắm",
  Health: "Sức khỏe",
  Weather: "Thời tiết",
  Transportation: "Giao thông",
  Technology: "Công nghệ",
  "Feelings & Emotions": "Cảm xúc",
  "Daily Activities": "Hoạt động hằng ngày",
  Sports: "Thể thao",
  "Art & Entertainment": "Nghệ thuật & giải trí",
  Animals: "Động vật",
  Environment: "Môi trường",
  "Home & Furniture": "Nhà cửa & nội thất",
  "Colors & Shapes": "Màu sắc & hình dạng",
  "Human Body": "Cơ thể người"
};

const topicStyles = [
  { icon: "⌂", background: "#edf3ff", color: "#4c80dd" },
  { icon: "▤", background: "#fff4e8", color: "#d39443" },
  { icon: "▧", background: "#eaf8f2", color: "#43a783" },
  { icon: "✧", background: "#f2efff", color: "#8c72dd" },
  { icon: "◉", background: "#fff0f1", color: "#d6757e" }
];

const topicGrid = document.querySelector("#topic-grid");
const topicTotal = document.querySelector("#topic-total");
const wordTotal = document.querySelector("#word-total");
const statsSection = document.querySelector(".stats");
const topicCountLabel = document.querySelector("#topic-count-label");
const dataMessage = document.querySelector("#data-message");
const topicListView = document.querySelector("#topic-list-view");
const topicDetailView = document.querySelector("#topic-detail-view");
const topicDetailTitleVi = document.querySelector("#topic-detail-title-vi");
const topicDetailTitleEn = document.querySelector("#topic-detail-title-en");
const topicDetailCount = document.querySelector("#topic-detail-count");
const wordSearchInput = document.querySelector("#word-search-input");
const wordResultsCount = document.querySelector("#word-results-count");
const wordGrid = document.querySelector("#word-grid");
const librarySearchView = document.querySelector("#library-search-view");
const librarySearchInput = document.querySelector("#library-search-input");
const libraryTypeFilter = document.querySelector("#library-type-filter");
const librarySortOrder = document.querySelector("#library-sort-order");
const libraryResultCount = document.querySelector("#library-result-count");
const libraryLoadWarning = document.querySelector("#library-load-warning");
const libraryResults = document.querySelector("#library-results");
const flashcardSession = document.querySelector("#flashcard-session");
const flashcardTopicSelect = document.querySelector("#flashcard-topic-select");
const flashcardDeckCount = document.querySelector("#flashcard-deck-count");
const flashcardDataWarning = document.querySelector("#flashcard-data-warning");
const flashcardStage = document.querySelector("#flashcard-stage");
const flashcardCard = document.querySelector("#flashcard-card");
const flashcardFront = document.querySelector("#flashcard-front");
const flashcardBack = document.querySelector("#flashcard-back");
const flashcardWordEn = document.querySelector("#flashcard-word-en");
const flashcardWordType = document.querySelector("#flashcard-word-type");
const flashcardWordIpa = document.querySelector("#flashcard-word-ipa");
const flashcardWordMeaning = document.querySelector("#flashcard-word-meaning");
const flashcardWordTopic = document.querySelector("#flashcard-word-topic");
const flashcardLearnedButton = document.querySelector("#flashcard-learned-toggle");
const flashcardEmpty = document.querySelector("#flashcard-empty");
const flashcardPosition = document.querySelector("#flashcard-position");
const flashcardPrevious = document.querySelector("#flashcard-previous");
const flashcardNext = document.querySelector("#flashcard-next");
const flashcardSpeakButton = document.querySelector("#flashcard-speak");
const flashcardSpeakLabel = document.querySelector("#flashcard-speak-label");
const flashcardSpeechStatus = document.querySelector("#flashcard-speech-status");
const quizSession = document.querySelector("#quiz-session");
const quizTopicSelect = document.querySelector("#quiz-topic-select");
const quizQuestionCount = document.querySelector("#quiz-question-count");
const quizAvailability = document.querySelector("#quiz-availability");
const quizSetupMessage = document.querySelector("#quiz-setup-message");
const quizDataWarning = document.querySelector("#quiz-data-warning");
const quizBeginButton = document.querySelector("#quiz-begin");
const quizSetup = document.querySelector("#quiz-setup");
const quizPlay = document.querySelector("#quiz-play");
const quizResults = document.querySelector("#quiz-results");
const quizPosition = document.querySelector("#quiz-position");
const quizScore = document.querySelector("#quiz-score");
const quizProgress = document.querySelector("#quiz-progress");
const quizContext = document.querySelector("#quiz-context");
const quizQuestionWord = document.querySelector("#quiz-question-word");
const quizOptions = document.querySelector("#quiz-options");
const quizOptionButtons = [...quizOptions.querySelectorAll(".quiz-option")];
const quizFeedback = document.querySelector("#quiz-feedback");
const quizFeedbackResult = document.querySelector("#quiz-feedback-result");
const quizFeedbackMeaning = document.querySelector("#quiz-feedback-meaning");
const quizFeedbackDetails = document.querySelector("#quiz-feedback-details");
const quizFeedbackTopic = document.querySelector("#quiz-feedback-topic");
const quizNextButton = document.querySelector("#quiz-next");
const quizResultTotal = document.querySelector("#quiz-result-total");
const quizResultScore = document.querySelector("#quiz-result-score");
const quizResultPercent = document.querySelector("#quiz-result-percent");
const progressLearnedCount = document.querySelector("#progress-learned-count");
const progressStudyStreak = document.querySelector("#progress-study-streak");
const progressQuizTotal = document.querySelector("#progress-quiz-total");
const progressQuizBest = document.querySelector("#progress-quiz-best");
const progressStorageState = document.querySelector("#progress-storage-state");
const progressCatalogState = document.querySelector("#progress-catalog-state");
const progressDataQuality = document.querySelector("#progress-data-quality");
const progressOverallCount = document.querySelector("#progress-overall-count");
const progressOverallPercent = document.querySelector("#progress-overall-percent");
const progressOverallBar = document.querySelector("#progress-overall-bar");
const progressTopicState = document.querySelector("#progress-topic-state");
const progressTopicList = document.querySelector("#progress-topic-list");
const progressQuizLatest = document.querySelector("#progress-quiz-latest");
const progressQuizBestResult = document.querySelector("#progress-quiz-best-result");
const topicDataCache = new Map();
const topicDataLoadingCounts = new Map();
let loadedTopicData = [];
let indexedTopics = [];
let selectedTopic = null;
let topicViewRequestId = 0;
let returnToTopicDetail = false;
let indexHasInvalidTopics = false;
let topicsLoadPromise;
let flashcardDeck = [];
let flashcardIndex = 0;
let flashcardFlipped = false;
let flashcardRequestId = 0;
let flashcardOpener = null;
let flashcardActiveUtterance = null;
let pendingFlashcardSpeech = null;
let queuedFlashcardSpeech = null;
let flashcardSpeechToken = 0;
let flashcardVoiceLoadTimeout;
let flashcardSpeakStartTimeout;
let flashcardSpeechStartTimeout;
let flashcardSpeechEndTimeout;
let flashcardSpeechPhase = "idle";
let quizQuestions = [];
let quizQuestionIndex = 0;
let quizCorrectCount = 0;
let quizAnswered = false;
let quizRequestId = 0;
let quizOpener = null;
let quizLastQuestionKeys = [];
let quizLastQuestionOrder = [];
let quizAttempt = null;
const PROGRESS_STORAGE_KEY = "englishHub.progress.v1";
const PROGRESS_SCHEMA_VERSION = 1;
let progressStorageMessage;
let progressStorageEnabled = true;
let progressData = createEmptyProgressData();
let learnedWordKeys = new Set();
let progressDataReadState = "loading";
let progressPersistenceState = "available";
let progressIndexState = "loading";
let progressVocabularyState = "loading";
let progressCatalogErrorMessage = "";
const supportsSpeechSynthesis =
  typeof window.speechSynthesis !== "undefined" &&
  typeof window.SpeechSynthesisUtterance === "function";
const FLASHCARD_SPEECH_CANCEL_SETTLE_MS = 100;
const FLASHCARD_SPEECH_START_TIMEOUT_MS = 5000;
const FLASHCARD_SPEECH_END_TIMEOUT_MS = 15000;

function createEmptyProgressData() {
  return {
    schemaVersion: PROGRESS_SCHEMA_VERSION,
    learnedWords: [],
    study: {
      lastStudyDate: null,
      streakDays: 0
    },
    quiz: createEmptyQuizProgress()
  };
}

function createEmptyQuizStats() {
  return {
    totalCompleted: 0,
    latest: null,
    best: null
  };
}

function createEmptyQuizProgress() {
  return {
    totalCompleted: 0,
    all: createEmptyQuizStats(),
    topics: {}
  };
}

function normalizeProgressEnglish(value) {
  return value
    .normalize("NFC")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();
}

function createProgressWordKey(topicId, englishWord) {
  if (topicId === null || topicId === undefined || String(topicId).trim() === "") {
    throw new Error("Không thể tạo khóa tiến độ khi thiếu topicId.");
  }
  if (typeof englishWord !== "string" || normalizeProgressEnglish(englishWord) === "") {
    throw new Error("Không thể tạo khóa tiến độ khi thiếu từ tiếng Anh.");
  }

  return JSON.stringify([
    String(topicId).trim(),
    normalizeProgressEnglish(englishWord)
  ]);
}

function parseProgressWordKey(key) {
  if (typeof key !== "string") {
    return null;
  }

  let parts;
  try {
    parts = JSON.parse(key);
  } catch {
    return null;
  }

  if (
    !Array.isArray(parts) ||
    parts.length !== 2 ||
    typeof parts[0] !== "string" ||
    parts[0].trim() === "" ||
    typeof parts[1] !== "string" ||
    parts[1] === "" ||
    normalizeProgressEnglish(parts[1]) !== parts[1]
  ) {
    return null;
  }

  return { topicId: parts[0], englishWord: parts[1] };
}

function formatLocalStudyDate(date = new Date()) {
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isValidStudyDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }

  const date = new Date(0);
  date.setHours(0, 0, 0, 0);
  date.setFullYear(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

function getPreviousStudyDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(0);
  date.setHours(0, 0, 0, 0);
  date.setFullYear(year, month - 1, day - 1);
  return formatLocalStudyDate(date);
}

function isValidQuizResult(value, scope, topicId = null) {
  if (
    !value ||
    typeof value !== "object" ||
    Array.isArray(value) ||
    value.scope !== scope ||
    value.topicId !== topicId ||
    !Number.isInteger(value.questionCount) ||
    value.questionCount < 1 ||
    !Number.isInteger(value.correctCount) ||
    value.correctCount < 0 ||
    value.correctCount > value.questionCount ||
    !Number.isInteger(value.percentage) ||
    value.percentage !== Math.round(
      (value.correctCount / value.questionCount) * 100
    ) ||
    typeof value.completedAt !== "string"
  ) {
    return false;
  }

  const completedAt = new Date(value.completedAt);
  if (
    Number.isNaN(completedAt.getTime()) ||
    completedAt.toISOString() !== value.completedAt
  ) {
    return false;
  }

  if (scope === "all") {
    return (
      typeof value.dataComplete === "boolean" &&
      Array.isArray(value.topicIdsUsed) &&
      new Set(value.topicIdsUsed).size === value.topicIdsUsed.length &&
      value.topicIdsUsed.every(
        (id) => typeof id === "string" && id.trim() !== "" && id.trim() === id
      )
    );
  }

  return (
    scope === "topic" &&
    typeof topicId === "string" &&
    topicId.trim() !== "" &&
    !Object.prototype.hasOwnProperty.call(value, "topicIdsUsed") &&
    !Object.prototype.hasOwnProperty.call(value, "dataComplete")
  );
}

function isValidQuizStats(value, scope, topicId = null) {
  if (
    !value ||
    typeof value !== "object" ||
    Array.isArray(value) ||
    !Number.isInteger(value.totalCompleted) ||
    value.totalCompleted < 0
  ) {
    return false;
  }

  if (value.totalCompleted === 0) {
    return value.latest === null && value.best === null;
  }

  if (!isValidQuizResult(value.latest, scope, topicId)) {
    return false;
  }

  if (value.best === null) {
    return scope === "all" && !value.latest.dataComplete;
  }

  return (
    isValidQuizResult(value.best, scope, topicId) &&
    (scope !== "all" || value.best.dataComplete)
  );
}

function isValidQuizProgress(value) {
  if (
    !value ||
    typeof value !== "object" ||
    Array.isArray(value) ||
    !Number.isInteger(value.totalCompleted) ||
    value.totalCompleted < 0 ||
    !isValidQuizStats(value.all, "all") ||
    !value.topics ||
    typeof value.topics !== "object" ||
    Array.isArray(value.topics)
  ) {
    return false;
  }

  let totalCompleted = value.all.totalCompleted;
  for (const [topicId, stats] of Object.entries(value.topics)) {
    if (
      topicId.trim() === "" ||
      !isValidQuizStats(stats, "topic", topicId)
    ) {
      return false;
    }
    totalCompleted += stats.totalCompleted;
  }

  return value.totalCompleted === totalCompleted;
}

function isValidProgressData(value) {
  if (
    !value ||
    typeof value !== "object" ||
    Array.isArray(value) ||
    value.schemaVersion !== PROGRESS_SCHEMA_VERSION ||
    !Array.isArray(value.learnedWords) ||
    !value.study ||
    typeof value.study !== "object" ||
    Array.isArray(value.study) ||
    (value.quiz !== undefined && !isValidQuizProgress(value.quiz)) ||
    !Number.isInteger(value.study.streakDays) ||
    value.study.streakDays < 0 ||
    (
      value.study.lastStudyDate !== null &&
      !isValidStudyDate(value.study.lastStudyDate)
    )
  ) {
    return false;
  }

  const uniqueKeys = new Set(value.learnedWords);
  return (
    uniqueKeys.size === value.learnedWords.length &&
    value.learnedWords.every((key) => parseProgressWordKey(key) !== null) &&
    (value.study.lastStudyDate !== null || value.study.streakDays === 0)
  );
}

function ensureProgressStorageMessage() {
  if (progressStorageMessage) {
    return;
  }

  const messageContainer = document.createElement("div");
  messageContainer.className = "page-width";
  progressStorageMessage = document.createElement("p");
  progressStorageMessage.className = "data-message";
  progressStorageMessage.id = "progress-storage-message";
  progressStorageMessage.setAttribute("role", "status");
  progressStorageMessage.setAttribute("aria-live", "polite");
  progressStorageMessage.hidden = true;
  messageContainer.append(progressStorageMessage);
  statsSection.insertAdjacentElement("afterend", messageContainer);
}

function disableProgressStorage(message, error) {
  progressStorageEnabled = false;
  progressPersistenceState = "session-only";
  progressStorageMessage.textContent = message;
  progressStorageMessage.hidden = false;
  if (error) {
    console.error("Không thể sử dụng bộ lưu tiến độ:", error);
  }
}

function persistProgress() {
  if (!progressStorageEnabled) {
    return false;
  }

  const nextProgressData = {
    ...progressData,
    schemaVersion: PROGRESS_SCHEMA_VERSION,
    learnedWords: [...learnedWordKeys].sort(),
    study: { ...progressData.study }
  };

  try {
    window.localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify(nextProgressData)
    );
  } catch (error) {
    disableProgressStorage(
      "Không thể lưu tiến độ vào localStorage. Các thay đổi hiện chỉ được giữ trong phiên này.",
      error
    );
    return false;
  }

  progressData = nextProgressData;
  return true;
}

function initializeProgressStorage() {
  ensureProgressStorageMessage();

  let storage;
  try {
    storage = window.localStorage;
  } catch (error) {
    progressDataReadState = "unavailable";
    disableProgressStorage(
      "Không thể truy cập localStorage. Tiến độ chỉ được giữ trong phiên này và sẽ không còn sau khi đóng trang.",
      error
    );
    return;
  }

  let storedProgress;
  try {
    storedProgress = storage.getItem(PROGRESS_STORAGE_KEY);
  } catch (error) {
    progressDataReadState = "unavailable";
    disableProgressStorage(
      "Không thể đọc localStorage. Tiến độ chỉ được giữ trong phiên này và sẽ không còn sau khi đóng trang.",
      error
    );
    return;
  }

  if (storedProgress === null) {
    progressDataReadState = "ready";
    progressData = createEmptyProgressData();
    learnedWordKeys = new Set();
    persistProgress();
    return;
  }

  let parsedProgress;
  try {
    parsedProgress = JSON.parse(storedProgress);
  } catch (error) {
    progressDataReadState = "invalid";
    disableProgressStorage(
      "Dữ liệu tiến độ đã lưu không hợp lệ. Dữ liệu gốc được giữ nguyên; tiến độ mới chỉ hoạt động trong phiên này.",
      error
    );
    return;
  }

  if (!isValidProgressData(parsedProgress)) {
    progressDataReadState = "invalid";
    disableProgressStorage(
      "Dữ liệu tiến độ không đúng cấu trúc hoặc phiên bản. Dữ liệu gốc được giữ nguyên; tiến độ mới chỉ hoạt động trong phiên này."
    );
    console.error("Cấu trúc dữ liệu tiến độ không hợp lệ.");
    return;
  }

  progressData = {
    ...parsedProgress,
    quiz: parsedProgress.quiz || createEmptyQuizProgress()
  };
  learnedWordKeys = new Set(parsedProgress.learnedWords);
  progressDataReadState = "ready";
}

function updateStudyActivity() {
  const today = formatLocalStudyDate();
  if (progressData.study.lastStudyDate === today) {
    return false;
  }

  const previousDate = progressData.study.lastStudyDate;
  progressData.study.streakDays =
    previousDate === getPreviousStudyDate(today)
      ? progressData.study.streakDays + 1
      : 1;
  progressData.study.lastStudyDate = today;
  return true;
}

function recordQuizCompletion(result) {
  const quizProgress = progressData.quiz;
  const stats = result.scope === "all"
    ? quizProgress.all
    : quizProgress.topics[result.topicId] || createEmptyQuizStats();

  stats.totalCompleted += 1;
  stats.latest = result;
  if (
    (result.scope === "topic" || result.dataComplete) &&
    (!stats.best || result.percentage > stats.best.percentage)
  ) {
    stats.best = result;
  }

  if (result.scope === "topic") {
    quizProgress.topics[result.topicId] = stats;
  }
  quizProgress.totalCompleted += 1;
  updateStudyActivity();
  persistProgress();
  refreshProgressIfNeeded();
}

function markWordLearned(topicId, englishWord) {
  const wordKey = createProgressWordKey(topicId, englishWord);
  const wasAdded = !learnedWordKeys.has(wordKey);
  if (wasAdded) {
    learnedWordKeys.add(wordKey);
  }

  const activityChanged = updateStudyActivity();
  if (wasAdded || activityChanged) {
    persistProgress();
  }
  refreshProgressIfNeeded();
  return wasAdded;
}

function unmarkWordLearned(topicId, englishWord) {
  const wordKey = createProgressWordKey(topicId, englishWord);
  if (!learnedWordKeys.delete(wordKey)) {
    return false;
  }

  persistProgress();
  refreshProgressIfNeeded();
  return true;
}

function hasLearnedWord(topicId, englishWord) {
  return learnedWordKeys.has(createProgressWordKey(topicId, englishWord));
}

function getStoredLearnedWordCount() {
  return learnedWordKeys.size;
}

function getStoredLearnedWordCountByTopic(topicId) {
  const selectedTopicId = String(topicId).trim();
  let count = 0;
  learnedWordKeys.forEach((key) => {
    if (parseProgressWordKey(key)?.topicId === selectedTopicId) {
      count += 1;
    }
  });
  return count;
}

function getStudyStreak() {
  const { lastStudyDate, streakDays } = progressData.study;
  if (
    lastStudyDate === formatLocalStudyDate() ||
    lastStudyDate === getPreviousStudyDate(formatLocalStudyDate())
  ) {
    return streakDays;
  }
  return 0;
}

function calculateProgressPercentage(learnedCount, totalWordCount) {
  if (
    !Number.isFinite(learnedCount) ||
    !Number.isFinite(totalWordCount) ||
    totalWordCount < 0
  ) {
    return null;
  }
  if (totalWordCount === 0) {
    return 0;
  }

  return Math.min(
    100,
    Math.max(0, Math.round((learnedCount / totalWordCount) * 1000) / 10)
  );
}

function getProgressQuizResults() {
  const quiz = progressData.quiz;
  if (!isValidQuizProgress(quiz)) {
    return { latest: null, best: null, isValid: false };
  }

  const latestCandidates = [];
  const bestCandidates = [];
  if (isValidQuizResult(quiz.all.latest, "all")) {
    latestCandidates.push(quiz.all.latest);
  }
  if (
    isValidQuizResult(quiz.all.best, "all") &&
    quiz.all.best.dataComplete
  ) {
    bestCandidates.push(quiz.all.best);
  }

  Object.entries(quiz.topics)
    .sort(([left], [right]) => left.localeCompare(right, "en", { numeric: true }))
    .forEach(([topicId, stats]) => {
      if (isValidQuizResult(stats.latest, "topic", topicId)) {
        latestCandidates.push(stats.latest);
      }
      if (isValidQuizResult(stats.best, "topic", topicId)) {
        bestCandidates.push(stats.best);
      }
    });

  const latest = latestCandidates.reduce(
    (selected, result) =>
      !selected ||
      Date.parse(result.completedAt) > Date.parse(selected.completedAt)
        ? result
        : selected,
    null
  );
  const best = bestCandidates.reduce(
    (selected, result) =>
      !selected || result.percentage > selected.percentage ? result : selected,
    null
  );

  return { latest, best, isValid: true };
}

function buildProgressViewModel() {
  const progressAvailable = progressDataReadState === "ready";
  const loadedTopicsById = new Map(
    loadedTopicData.map((topic) => [String(topic.id), topic])
  );
  const indexedTopicIds = new Set(indexedTopics.map((topic) => String(topic.id)));
  const storedKeysByTopic = new Map();
  let orphanedLearnedCount = 0;
  let unverifiedLearnedCount = 0;

  if (progressAvailable && progressIndexState !== "ready") {
    unverifiedLearnedCount = getStoredLearnedWordCount();
  } else if (progressAvailable) {
    learnedWordKeys.forEach((key) => {
      const parsedKey = parseProgressWordKey(key);
      if (!parsedKey) {
        orphanedLearnedCount += 1;
        return;
      }
      if (!indexedTopicIds.has(parsedKey.topicId)) {
        orphanedLearnedCount += 1;
        return;
      }

      if (!storedKeysByTopic.has(parsedKey.topicId)) {
        storedKeysByTopic.set(parsedKey.topicId, new Set());
      }
      storedKeysByTopic.get(parsedKey.topicId).add(key);
    });
  }

  let topicProgressCount = 0;
  const topicRows = indexedTopics.map((topic) => {
    const topicId = String(topic.id);
    const storedCount = progressAvailable
      ? getStoredLearnedWordCountByTopic(topic.id)
      : null;
    const topicData = loadedTopicsById.get(topicId);
    const validTotal = Number.isInteger(topic.word_count) &&
      topic.word_count >= 0;
    const isTopicLoading =
      (topicDataLoadingCounts.get(topicId) || 0) > 0 ||
      progressVocabularyState === "loading";
    let learnedCount = null;
    const verificationStatus = topicData
      ? progressAvailable && validTotal
        ? "verified"
        : "unavailable"
      : isTopicLoading
        ? "loading"
        : "unverified";
    let orphanedCount = 0;

    if (verificationStatus === "verified") {
      const topicLearnedKeys = storedKeysByTopic.get(topicId) || new Set();
      const validWordKeys = new Set(
        topicData.words.map((word) => createProgressWordKey(topicData.id, word.en))
      );
      learnedCount = [...topicLearnedKeys].filter((key) =>
        validWordKeys.has(key)
      ).length;
      orphanedCount = Math.max(0, storedCount - learnedCount);
      orphanedLearnedCount += orphanedCount;
    } else if (!topicData && progressAvailable && storedCount > 0) {
      unverifiedLearnedCount += storedCount;
    }

    const totalWordCount = validTotal ? Number(topic.word_count) : null;
    const percentage = verificationStatus !== "verified" ||
      learnedCount === null ||
      totalWordCount === null
      ? null
      : calculateProgressPercentage(learnedCount, totalWordCount);

    if (verificationStatus === "verified" && learnedCount !== null) {
      topicProgressCount += learnedCount;
    }

    return {
      id: topicId,
      titleEn: topic.title_en,
      titleVi: topic.title_vi,
      learnedCount,
      totalWordCount,
      percentage,
      verificationStatus,
      orphanedCount,
      unverifiedCount:
        !topicData && progressAvailable ? storedCount : 0
    };
  });

  const validTopicTotals = indexedTopics
    .map((topic) => topic.word_count)
    .filter((count) => Number.isInteger(count) && count >= 0);
  const hasInvalidTopicTotals =
    validTopicTotals.length !== indexedTopics.length;
  const totalWordCount =
    progressIndexState === "ready" &&
    indexedTopics.length > 0 &&
    !indexHasInvalidTopics &&
    !hasInvalidTopicTotals
    ? validTopicTotals.reduce((total, count) => total + count, 0)
    : null;
  const verifiedLearnedCount =
    progressAvailable &&
    progressIndexState === "ready" &&
    loadedTopicData.length > 0
      ? topicProgressCount
      : null;
  const overallPercentage =
    verifiedLearnedCount === null || totalWordCount === null
    ? null
    : calculateProgressPercentage(verifiedLearnedCount, totalWordCount);
  const quizResults = progressAvailable
    ? getProgressQuizResults()
    : { latest: null, best: null, isValid: false };

  return {
    progressAvailable,
    progressIndexState,
    progressVocabularyState,
    progressPersistenceState,
    progressDataReadState,
    progressStorageMessage: progressStorageMessage?.textContent || "",
    learnedCount: verifiedLearnedCount,
    studyStreak: progressAvailable ? getStudyStreak() : null,
    quizTotal: progressAvailable && quizResults.isValid
      ? progressData.quiz.totalCompleted
      : null,
    quizDataValid: quizResults.isValid,
    totalWordCount,
    overallPercentage,
    hasTopicDataLoading: topicDataLoadingCounts.size > 0,
    topicRows,
    latestQuiz: quizResults.latest,
    bestQuiz: quizResults.best,
    orphanedLearnedCount,
    unverifiedLearnedCount,
    hasInvalidTopicTotals,
    hasInvalidTopics: indexHasInvalidTopics,
    catalogErrorMessage: progressCatalogErrorMessage
  };
}

function setProgressMessage(element, message, className = "") {
  element.textContent = message;
  element.hidden = message === "";
  element.classList.toggle("is-warning", className === "warning");
  element.classList.toggle("is-error", className === "error");
}

function renderProgressOverview(data) {
  const learnedCountIsLoading =
    data.progressIndexState === "loading" ||
    data.progressVocabularyState === "loading" ||
    data.hasTopicDataLoading;
  progressLearnedCount.textContent = data.learnedCount !== null
    ? data.learnedCount.toLocaleString("vi-VN")
    : learnedCountIsLoading
      ? "Đang tải..."
      : "—";
  progressStudyStreak.textContent = data.progressAvailable
    ? data.studyStreak.toLocaleString("vi-VN")
    : "—";
  progressQuizTotal.textContent = data.quizTotal === null
    ? "—"
    : data.quizTotal.toLocaleString("vi-VN");
  progressQuizBest.textContent = data.quizDataValid
    ? data.bestQuiz
      ? `${data.bestQuiz.percentage.toLocaleString("vi-VN")}%`
      : "—"
    : "—";

  if (data.progressIndexState === "loading") {
    progressOverallCount.textContent = "Đang tải danh mục chủ đề...";
    progressOverallPercent.textContent = "—";
    progressOverallBar.hidden = true;
  } else if (data.progressIndexState === "error") {
    progressOverallCount.textContent = "Không thể xác định tổng số từ.";
    progressOverallPercent.textContent = "—";
    progressOverallBar.hidden = true;
  } else if (!data.progressAvailable) {
    progressOverallCount.textContent = "Không thể đọc dữ liệu tiến độ.";
    progressOverallPercent.textContent = "—";
    progressOverallBar.hidden = true;
  } else if (data.totalWordCount === null) {
    progressOverallCount.textContent = "Không thể xác định tổng số từ.";
    progressOverallPercent.textContent = "—";
    progressOverallBar.hidden = true;
  } else if (data.learnedCount === null) {
    progressOverallCount.textContent =
      data.progressVocabularyState === "loading" || data.hasTopicDataLoading
        ? "Đang xác minh dữ liệu từ vựng..."
        : "Không đủ dữ liệu đã xác minh để tính tiến độ.";
    progressOverallPercent.textContent = "—";
    progressOverallBar.hidden = true;
  } else {
    progressOverallCount.textContent =
      `${data.learnedCount.toLocaleString("vi-VN")} / ${data.totalWordCount.toLocaleString("vi-VN")} từ đã xác minh`;
    progressOverallPercent.textContent =
      `${data.overallPercentage.toLocaleString("vi-VN", { maximumFractionDigits: 1 })}%`;
    progressOverallBar.value = data.overallPercentage;
    progressOverallBar.hidden = false;
  }
}

function renderTopicProgress(rows, data) {
  progressTopicList.replaceChildren();

  if (data.progressIndexState === "loading") {
    setProgressMessage(progressTopicState, "Đang tải danh mục chủ đề...");
    return;
  }
  if (data.progressIndexState === "error") {
    setProgressMessage(
      progressTopicState,
      "Không thể hiển thị tiến độ chủ đề vì danh mục không tải được.",
      "error"
    );
    return;
  }
  if (rows.length === 0) {
    setProgressMessage(progressTopicState, "Chưa có chủ đề trong danh mục.");
    return;
  }

  setProgressMessage(progressTopicState, "");
  rows.forEach((row) => {
    const item = document.createElement("article");
    item.className = "progress-topic-row";

    const heading = document.createElement("div");
    heading.className = "progress-topic-heading";
    const title = document.createElement("h4");
    title.textContent = row.titleEn;
    const translation = document.createElement("p");
    translation.textContent = row.titleVi || "";
    heading.append(title, translation);

    const count = document.createElement("p");
    count.className = "progress-topic-count";
    if (row.verificationStatus === "loading") {
      count.textContent = "Đang tải...";
    } else if (row.verificationStatus === "unverified") {
      count.textContent = "Chưa xác minh";
    } else if (row.verificationStatus === "unavailable") {
      count.textContent = "Không khả dụng";
    } else {
      count.textContent =
        `${row.learnedCount.toLocaleString("vi-VN")} / ${row.totalWordCount.toLocaleString("vi-VN")} từ`;
    }

    const percentage = document.createElement("span");
    percentage.className = "progress-topic-percent";
    percentage.textContent = row.percentage === null
      ? "—"
      : `${row.percentage.toLocaleString("vi-VN", { maximumFractionDigits: 1 })}%`;

    const meter = document.createElement("progress");
    meter.className = "progress-meter progress-topic-meter";
    meter.max = 100;
    meter.value = row.percentage === null ? 0 : row.percentage;
    meter.setAttribute(
      "aria-label",
      `Tiến độ ${row.titleEn}: ${row.percentage === null ? "chưa xác định" : `${row.percentage.toLocaleString("vi-VN", { maximumFractionDigits: 1 })}%`}`
    );
    meter.hidden = row.percentage === null;

    const details = document.createElement("div");
    details.className = "progress-topic-details";
    details.append(count, percentage);

    item.append(heading, details, meter);
    if (
      row.verificationStatus === "unverified" &&
      row.unverifiedCount > 0
    ) {
      const note = document.createElement("p");
      note.className = "progress-topic-note";
      note.textContent =
        `${row.unverifiedCount.toLocaleString("vi-VN")} từ đã lưu chưa thể xác minh vì dữ liệu chủ đề chưa tải được.`;
      item.append(note);
    }
    if (row.orphanedCount > 0) {
      const note = document.createElement("p");
      note.className = "progress-topic-note is-warning";
      note.textContent =
        `${row.orphanedCount.toLocaleString("vi-VN")} khóa cũ không còn khớp dữ liệu chủ đề; đã giữ nguyên và không tính vào tỷ lệ.`;
      item.append(note);
    }
    progressTopicList.append(item);
  });
}

function appendProgressQuizDetail(container, label, value) {
  const detail = document.createElement("p");
  detail.className = "progress-quiz-detail";
  const detailLabel = document.createElement("span");
  detailLabel.textContent = `${label}: `;
  const detailValue = document.createElement("strong");
  detailValue.textContent = value;
  detail.append(detailLabel, detailValue);
  container.append(detail);
}

function renderProgressQuizResult(
  container,
  result,
  data,
  emptyMessage = "Chưa có bài Quiz hoàn thành"
) {
  container.replaceChildren();
  if (!data.progressAvailable || !data.quizDataValid) {
    const message = document.createElement("p");
    message.className = "progress-empty-state";
    message.textContent = "Không thể đọc dữ liệu kết quả Quiz.";
    container.append(message);
    return;
  }
  if (!result) {
    const message = document.createElement("p");
    message.className = "progress-empty-state";
    message.textContent = emptyMessage;
    container.append(message);
    return;
  }

  const scope = document.createElement("p");
  scope.className = "progress-quiz-scope";
  if (result.scope === "all") {
    scope.textContent = "Toàn thư viện";
  } else {
    const topic = indexedTopics.find(
      (item) => String(item.id) === result.topicId
    );
    scope.textContent = topic
      ? `Chủ đề: ${topic.title_en}${topic.title_vi ? ` · ${topic.title_vi}` : ""}`
      : `Chủ đề không còn trong danh mục (ID ${result.topicId})`;
  }
  container.append(scope);
  appendProgressQuizDetail(
    container,
    "Số câu đúng",
    `${result.correctCount.toLocaleString("vi-VN")} / ${result.questionCount.toLocaleString("vi-VN")}`
  );
  appendProgressQuizDetail(
    container,
    "Chính xác",
    `${result.percentage.toLocaleString("vi-VN")}%`
  );
  appendProgressQuizDetail(
    container,
    "Hoàn thành",
    new Intl.DateTimeFormat("vi-VN", {
      dateStyle: "medium",
      timeStyle: "short"
    }).format(new Date(result.completedAt))
  );
}

function renderQuizProgress(latest, best, data) {
  const noQuizCompleted = data.quizTotal === 0;
  renderProgressQuizResult(
    progressQuizLatest,
    latest,
    data,
    noQuizCompleted
      ? "Chưa có bài Quiz hoàn thành"
      : "Không có kết quả Quiz hợp lệ để hiển thị."
  );
  renderProgressQuizResult(
    progressQuizBestResult,
    best,
    data,
    noQuizCompleted
      ? "Chưa có bài Quiz hoàn thành"
      : "Chưa có kết quả Quiz đầy đủ để xác định điểm tốt nhất."
  );
}

function renderProgressPage() {
  const data = buildProgressViewModel();
  renderProgressOverview(data);
  renderTopicProgress(data.topicRows, data);
  renderQuizProgress(data.latestQuiz, data.bestQuiz, data);

  if (data.progressDataReadState === "invalid" ||
      data.progressDataReadState === "unavailable") {
    setProgressMessage(
      progressStorageState,
      data.progressStorageMessage ||
        "Không thể đọc dữ liệu tiến độ đã lưu.",
      "error"
    );
  } else if (data.progressPersistenceState === "session-only") {
    setProgressMessage(
      progressStorageState,
      data.progressStorageMessage ||
        "Tiến độ hiện chỉ được giữ trong phiên này, không được lưu lâu dài.",
      "warning"
    );
  } else {
    setProgressMessage(progressStorageState, "");
  }

  if (data.progressIndexState === "loading") {
    setProgressMessage(progressCatalogState, "Đang tải danh mục chủ đề...");
  } else if (data.progressIndexState === "error") {
    setProgressMessage(
      progressCatalogState,
      data.catalogErrorMessage
        ? `Không thể tải index.json: ${data.catalogErrorMessage}`
        : "Không thể tải index.json nên chưa xác định được dữ liệu chủ đề.",
      "error"
    );
  } else if (data.hasInvalidTopics || data.hasInvalidTopicTotals) {
    setProgressMessage(
      progressCatalogState,
      "Một số mục trong index.json không hợp lệ; tổng chủ đề/từ có thể chưa đầy đủ.",
      "warning"
    );
  } else if (
    data.progressVocabularyState === "loading" ||
    data.hasTopicDataLoading
  ) {
    setProgressMessage(
      progressCatalogState,
      "Đang tải dữ liệu từ vựng để xác minh các từ đã đánh dấu..."
    );
  } else if (
    data.progressVocabularyState === "partial" &&
    loadedTopicData.length === 0
  ) {
    setProgressMessage(
      progressCatalogState,
      "Không có đủ dữ liệu từ vựng hợp lệ để tính tiến độ.",
      "error"
    );
  } else if (data.progressVocabularyState === "partial") {
    setProgressMessage(
      progressCatalogState,
      "Một số chủ đề chưa tải được dữ liệu. Tiến độ hiện tại chỉ tính những từ đã xác minh và có thể chưa phản ánh đầy đủ kết quả học tập.",
      "warning"
    );
  } else {
    setProgressMessage(progressCatalogState, "");
  }

  const qualityMessages = [];
  if (data.unverifiedLearnedCount > 0) {
    if (data.progressIndexState === "error") {
      qualityMessages.push(
        `${data.unverifiedLearnedCount.toLocaleString("vi-VN")} khóa tiến độ chưa thể đối chiếu vì index.json không tải được.`
      );
    } else if (data.progressVocabularyState === "loading") {
      qualityMessages.push(
        `${data.unverifiedLearnedCount.toLocaleString("vi-VN")} khóa từ đang chờ dữ liệu chủ đề tải xong để xác minh.`
      );
    } else if (data.progressIndexState === "ready") {
      qualityMessages.push(
        `${data.unverifiedLearnedCount.toLocaleString("vi-VN")} khóa từ thuộc chủ đề chưa tải được nên chưa thể xác minh.`
      );
    }
  }
  if (data.orphanedLearnedCount > 0) {
    qualityMessages.push(
      `${data.orphanedLearnedCount.toLocaleString("vi-VN")} khóa tiến độ không còn khớp dữ liệu hiện tại; dữ liệu được giữ nguyên và không tính vào tỷ lệ đã xác minh.`
    );
  }
  setProgressMessage(
    progressDataQuality,
    qualityMessages.join(" "),
    qualityMessages.length > 0 ? "warning" : ""
  );
}

function refreshProgressIfNeeded() {
  if (progressNavigationIsActive || window.location.hash === "#progress") {
    renderProgressPage();
  }
}

function renderTopics(topics) {
  topicGrid.replaceChildren();

  if (topics.length === 0) {
    topicGrid.innerHTML = '<p class="empty-message">Chưa có chủ đề nào trong thư viện.</p>';
    topicCountLabel.textContent = "Chưa có chủ đề";
    return;
  }

  topics.forEach((topic, index) => {
    const style = topicStyles[index % topicStyles.length];
    const card = document.createElement("article");
    card.className = "topic-card";
    card.dataset.topicId = String(topic.id);
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Mở chủ đề ${topic.title_en}`);
    card.innerHTML = `
      <div class="topic-card-top">
        <span class="topic-icon" aria-hidden="true" style="background:${style.background};color:${style.color}">${style.icon}</span>
        <span class="topic-number">${String(topic.id).padStart(2, "0")}</span>
      </div>
      <h3 class="topic-title-en"></h3>
      <p class="topic-title-vi"></p>
      <div class="topic-meta">${Number(topic.word_count).toLocaleString("vi-VN")} từ <span>·</span> trong chủ đề</div>
    `;
    card.querySelector(".topic-title-en").textContent = topic.title_en;
    card.querySelector(".topic-title-vi").textContent =
      topicTranslations[topic.title_en] || "Chủ đề từ vựng";
    topicGrid.append(card);
  });

  topicCountLabel.textContent = `${topics.length} chủ đề`;
}

function validateTopicData(topic, data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Dữ liệu chủ đề không phải là một đối tượng hợp lệ.");
  }

  if (
    data.id !== topic.id ||
    data.title_en !== topic.title_en ||
    data.title_vi !== topic.title_vi
  ) {
    throw new Error("Thông tin chủ đề không khớp với index.json.");
  }

  if (!Array.isArray(data.words)) {
    throw new Error("Tệp chủ đề không có mảng words hợp lệ.");
  }

  if (
    !Number.isInteger(data.word_count) ||
    data.word_count !== data.words.length ||
    data.word_count !== Number(topic.word_count)
  ) {
    throw new Error("Số từ không khớp với word_count trong dữ liệu.");
  }

  const invalidWordIndex = data.words.findIndex((word) =>
    !word ||
    typeof word !== "object" ||
    ["en", "type", "ipa", "vi"].some(
      (field) => typeof word[field] !== "string" || word[field].trim() === ""
    )
  );
  if (invalidWordIndex !== -1) {
    throw new Error(`Từ ở vị trí ${invalidWordIndex + 1} thiếu trường dữ liệu hợp lệ.`);
  }

  return {
    ...topic,
    id: data.id,
    title_en: data.title_en,
    title_vi: data.title_vi,
    word_count: data.word_count,
    words: data.words
  };
}

function loadTopicData(topic) {
  if (
    typeof topic.file !== "string" ||
    !/^data\/[^/]+\.json$/.test(topic.file)
  ) {
    return Promise.reject(
      new Error(`Đường dẫn tệp chủ đề không hợp lệ: ${topic.file || "(trống)"}.`)
    );
  }

  if (!topicDataCache.has(topic.file)) {
    const request = fetch(`./${topic.file}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}.`);
        }
        return response.json();
      })
      .then((data) => validateTopicData(topic, data))
      .catch((error) => {
        topicDataCache.delete(topic.file);
        throw new Error(
          `Không thể tải ${topic.title_en} (${topic.file}): ${error.message}`
        );
      });

    topicDataCache.set(topic.file, request);
  }

  return topicDataCache.get(topic.file);
}

async function loadVocabulary(topics) {
  const topicIds = topics.map((topic) => String(topic.id));
  topicIds.forEach((topicId) => {
    topicDataLoadingCounts.set(
      topicId,
      (topicDataLoadingCounts.get(topicId) || 0) + 1
    );
  });
  refreshProgressIfNeeded();

  let results;
  try {
    results = await Promise.all(topics.map(async (topic) => {
      try {
        return { data: await loadTopicData(topic) };
      } catch (error) {
        console.error("Lỗi tải dữ liệu chủ đề:", error);
        return { error: error.message };
      }
    }));
  } finally {
    topicIds.forEach((topicId) => {
      const loadingCount = topicDataLoadingCounts.get(topicId) || 0;
      if (loadingCount <= 1) {
        topicDataLoadingCounts.delete(topicId);
      } else {
        topicDataLoadingCounts.set(topicId, loadingCount - 1);
      }
    });
    refreshProgressIfNeeded();
  }

  return {
    topics: results.filter((result) => result.data).map((result) => result.data),
    errors: results.filter((result) => result.error).map((result) => result.error)
  };
}

function updateLoadedTopicStats() {
  const loadedWordCount = loadedTopicData.reduce(
    (total, topic) => total + topic.words.length,
    0
  );
  topicTotal.textContent = loadedTopicData.length.toLocaleString("vi-VN");
  wordTotal.textContent = loadedWordCount.toLocaleString("vi-VN");
}

function updateProgressVocabularyState() {
  if (
    progressIndexState !== "ready" ||
    progressVocabularyState === "loading"
  ) {
    return;
  }

  const loadedIds = new Set(
    loadedTopicData.map((topic) => String(topic.id))
  );
  progressVocabularyState =
    indexHasInvalidTopics ||
    indexedTopics.some((topic) => !loadedIds.has(String(topic.id)))
      ? "partial"
      : "ready";
}

function mergeLoadedTopicData(topics) {
  const loadedIds = new Set(
    loadedTopicData.map((topic) => String(topic.id))
  );
  topics.forEach((topic) => {
    const topicId = String(topic.id);
    if (!loadedIds.has(topicId)) {
      loadedTopicData.push(topic);
      loadedIds.add(topicId);
    }
  });

  updateLoadedTopicStats();
  updateProgressVocabularyState();
  refreshProgressIfNeeded();
}

function updateVocabularyLoadMessages(errors = []) {
  const loadedIds = new Set(loadedTopicData.map((topic) => topic.id));
  const failedTopics = indexedTopics.filter((topic) => !loadedIds.has(topic.id));
  const warnings = [];
  const statusMessages = [];

  if (indexHasInvalidTopics) {
    warnings.push(
      "Một số mục trong index.json không hợp lệ; kết quả chưa bao gồm toàn bộ thư viện."
    );
    statusMessages.push("Một số mục trong index.json không hợp lệ nên chưa được tải.");
  }
  if (failedTopics.length > 0) {
    const failedNames = failedTopics.map((topic) => topic.title_en).join(", ");
    const errorDetails = errors.length ? ` ${errors.join(" ")}` : "";
    warnings.push(
      `Kết quả chưa bao gồm toàn bộ thư viện. Không tải được các chủ đề: ${failedNames}.${errorDetails}`
    );
    statusMessages.push(
      `Tải được ${loadedTopicData.length}/${indexedTopics.length} chủ đề. Chưa tải được các chủ đề: ${failedNames}.${errorDetails}`
    );
  }

  dataMessage.hidden = statusMessages.length === 0;
  dataMessage.textContent = statusMessages.join(" ");
  libraryLoadWarning.hidden = warnings.length === 0;
  libraryLoadWarning.textContent = warnings.join(" ");
}

function renderWords(topic, searchTerm = "") {
  const query = searchTerm.trim().toLowerCase();
  const words = topic.words.filter((word) =>
    [word.en, word.type, word.ipa, word.vi]
      .some((value) => value.toLowerCase().includes(query))
  );

  wordResultsCount.textContent = `${words.length} / ${topic.words.length} từ`;

  if (words.length === 0) {
    wordGrid.replaceChildren();
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-message word-empty-state";
    emptyMessage.textContent = "Không tìm thấy từ vựng phù hợp trong chủ đề này.";
    wordGrid.append(emptyMessage);
    return;
  }

  renderWordCards(words.map((word) => ({ word })), wordGrid);
}

function renderWordCards(entries, container) {
  container.replaceChildren();

  entries.forEach(({ word, topic }) => {
    const card = document.createElement("article");
    card.className = "word-card";

    const heading = document.createElement("div");
    heading.className = "word-card-heading";

    const wordName = document.createElement("h3");
    wordName.textContent = word.en;

    const partOfSpeech = document.createElement("span");
    partOfSpeech.className = "word-type";
    partOfSpeech.textContent = word.type;
    heading.append(wordName, partOfSpeech);

    const pronunciation = document.createElement("p");
    pronunciation.className = "word-ipa";
    const pronunciationLabel = document.createElement("span");
    pronunciationLabel.className = "word-field-label";
    pronunciationLabel.textContent = "IPA";
    const pronunciationValue = document.createElement("span");
    pronunciationValue.textContent = word.ipa;
    pronunciation.append(pronunciationLabel, pronunciationValue);

    const meaning = document.createElement("p");
    meaning.className = "word-meaning";
    meaning.textContent = word.vi;

    card.append(heading, pronunciation, meaning);
    if (topic) {
      const topicName = document.createElement("p");
      topicName.className = "word-topic";
      topicName.textContent = `Chủ đề: ${topic.title_en} · ${topic.title_vi}`;
      card.append(topicName);
    }
    container.append(card);
  });
}

function updateLibraryTypeOptions() {
  const selectedType = libraryTypeFilter.value;
  const types = new Set();
  loadedTopicData.forEach((topic) => {
    topic.words.forEach((word) => types.add(word.type));
  });

  libraryTypeFilter.replaceChildren();
  const allTypesOption = document.createElement("option");
  allTypesOption.value = "";
  allTypesOption.textContent = "Tất cả loại từ";
  libraryTypeFilter.append(allTypesOption);

  [...types].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }))
    .forEach((type) => {
      const option = document.createElement("option");
      option.value = type;
      option.textContent = type;
      libraryTypeFilter.append(option);
    });

  if (types.has(selectedType)) {
    libraryTypeFilter.value = selectedType;
  }
}

function getLibraryResults() {
  const query = librarySearchInput.value.trim().toLowerCase();
  const selectedType = libraryTypeFilter.value;
  const sortDirection = librarySortOrder.value === "za" ? -1 : 1;
  const results = [];

  loadedTopicData.forEach((topic) => {
    topic.words.forEach((word) => {
      if (selectedType && word.type !== selectedType) {
        return;
      }

      if (
        query &&
        ![word.en, word.vi, word.ipa]
          .some((value) => value.toLowerCase().includes(query))
      ) {
        return;
      }

      results.push({ word, topic });
    });
  });

  results.sort((a, b) => {
    const wordOrder = a.word.en.localeCompare(
      b.word.en,
      "en",
      { sensitivity: "base" }
    );
    return wordOrder === 0 ? a.topic.id - b.topic.id : wordOrder * sortDirection;
  });

  return results;
}

function renderLibraryResults() {
  const results = getLibraryResults();
  libraryResultCount.textContent =
    `${results.length.toLocaleString("vi-VN")} kết quả`;

  if (results.length === 0) {
    libraryResults.replaceChildren();
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-message word-empty-state";
    emptyMessage.textContent = "Không tìm thấy từ vựng phù hợp trong thư viện.";
    libraryResults.append(emptyMessage);
    return;
  }

  renderWordCards(results, libraryResults);
}

async function openTopic(topicId) {
  const topic = indexedTopics.find((item) => String(item.id) === String(topicId));
  if (!topic) {
    return;
  }

  const requestId = ++topicViewRequestId;
  selectedTopic = null;
  returnToTopicDetail = false;
  topicListView.hidden = true;
  topicDetailView.hidden = false;
  librarySearchView.hidden = true;
  topicDetailTitleVi.textContent = topic.title_vi;
  topicDetailTitleEn.textContent = topic.title_en;
  topicDetailCount.textContent = "Đang tải từ vựng...";
  wordSearchInput.value = "";
  wordResultsCount.textContent = "";
  wordGrid.innerHTML = '<p class="loading-message">Đang tải từ vựng...</p>';
  topicDetailView.scrollIntoView({ behavior: getScrollBehavior(), block: "start" });

  let topicData = loadedTopicData.find((item) => item.id === topic.id);
  if (!topicData) {
    const vocabulary = await loadVocabulary([topic]);
    mergeLoadedTopicData(vocabulary.topics);
    if (requestId !== topicViewRequestId) {
      return;
    }

    [topicData] = vocabulary.topics;
    if (!topicData) {
      topicDetailCount.textContent = "Chưa tải được dữ liệu";
      wordGrid.replaceChildren();
      const errorMessage = document.createElement("p");
      errorMessage.className = "data-message";
      errorMessage.textContent = vocabulary.errors.join(" ");
      wordGrid.append(errorMessage);
      return;
    }
  }

  if (requestId !== topicViewRequestId) {
    return;
  }

  selectedTopic = topicData;
  topicDetailCount.textContent = `${topicData.words.length} từ trong chủ đề`;
  renderWords(topicData, wordSearchInput.value);
}

function closeTopic() {
  topicViewRequestId += 1;
  selectedTopic = null;
  returnToTopicDetail = false;
  wordSearchInput.value = "";
  topicDetailView.hidden = true;
  topicListView.hidden = false;
  librarySearchView.hidden = true;
  topicListView.scrollIntoView({ behavior: getScrollBehavior(), block: "start" });
}

async function openLibrarySearch() {
  const requestId = ++topicViewRequestId;
  returnToTopicDetail = !topicDetailView.hidden && selectedTopic !== null;
  topicListView.hidden = true;
  topicDetailView.hidden = true;
  librarySearchView.hidden = false;
  libraryResultCount.textContent = "Đang chuẩn bị dữ liệu...";
  libraryLoadWarning.hidden = true;
  libraryLoadWarning.textContent = "";
  libraryResults.innerHTML = '<p class="loading-message">Đang tải dữ liệu thư viện...</p>';
  librarySearchView.scrollIntoView({ behavior: getScrollBehavior(), block: "start" });

  if (topicsLoadPromise) {
    await topicsLoadPromise;
  }
  if (requestId !== topicViewRequestId) {
    return;
  }

  if (indexedTopics.length === 0) {
    libraryLoadWarning.hidden = false;
    libraryLoadWarning.textContent =
      "Không có chủ đề hợp lệ từ index.json; chưa thể tìm kiếm thư viện.";
    updateLibraryTypeOptions();
    renderLibraryResults();
    return;
  }

  const loadedIds = new Set(loadedTopicData.map((topic) => topic.id));
  const missingTopics = indexedTopics.filter((topic) => !loadedIds.has(topic.id));
  const vocabulary = await loadVocabulary(missingTopics);
  mergeLoadedTopicData(vocabulary.topics);
  if (requestId !== topicViewRequestId) {
    return;
  }

  updateVocabularyLoadMessages(vocabulary.errors);
  updateLibraryTypeOptions();
  renderLibraryResults();
}

function closeLibrarySearch() {
  topicViewRequestId += 1;
  librarySearchView.hidden = true;

  if (returnToTopicDetail && selectedTopic) {
    topicListView.hidden = true;
    topicDetailView.hidden = false;
    topicDetailView.scrollIntoView({ behavior: getScrollBehavior(), block: "start" });
  } else {
    topicListView.hidden = false;
    topicDetailView.hidden = true;
    topicListView.scrollIntoView({ behavior: getScrollBehavior(), block: "start" });
  }

  returnToTopicDetail = false;
}

function updateFlashcardTopicOptions() {
  const selectedValue = flashcardTopicSelect.value || "all";
  flashcardTopicSelect.replaceChildren();

  const allTopicsOption = document.createElement("option");
  allTopicsOption.value = "all";
  allTopicsOption.textContent = "Toàn bộ từ vựng";
  flashcardTopicSelect.append(allTopicsOption);

  const loadedIds = new Set(loadedTopicData.map((topic) => topic.id));
  indexedTopics.forEach((topic) => {
    const option = document.createElement("option");
    option.value = String(topic.id);
    option.textContent = `${topic.title_en} · ${topic.title_vi}${
      loadedIds.has(topic.id) ? "" : " (chưa tải)"
    }`;
    flashcardTopicSelect.append(option);
  });

  flashcardTopicSelect.value = [...flashcardTopicSelect.options]
    .some((option) => option.value === selectedValue)
    ? selectedValue
    : "all";
  flashcardTopicSelect.disabled = indexedTopics.length === 0;
}

function setFlashcardSpeechStatus(message, state = "") {
  flashcardSpeechStatus.textContent = message;
  flashcardSpeechStatus.hidden = message.length === 0;
  flashcardSpeechStatus.classList.toggle("is-speaking", state === "speaking");
}

function updateFlashcardSpeakButton() {
  const hasCurrentCard = Boolean(flashcardDeck[flashcardIndex]);
  const isSpeaking = flashcardSpeechPhase === "speaking";

  flashcardSpeakButton.disabled =
    !supportsSpeechSynthesis || !hasCurrentCard || flashcardFlipped;
  flashcardSpeakButton.classList.toggle("is-speaking", isSpeaking);
  flashcardSpeakLabel.textContent = isSpeaking ? "Đang phát âm..." : "Phát âm";
  flashcardSpeakButton.setAttribute(
    "aria-label",
    isSpeaking ? "Đang phát âm từ tiếng Anh" : "Phát âm từ tiếng Anh"
  );
}

function getFlashcardSpeechQueueState() {
  try {
    return {
      speaking: Boolean(window.speechSynthesis.speaking),
      pending: Boolean(window.speechSynthesis.pending)
    };
  } catch (error) {
    return {
      speaking: "unknown",
      pending: "unknown",
      queueStateError: error.message
    };
  }
}

function logFlashcardSpeech(event, details = {}) {
  if (window.ENGLISH_HUB_SPEECH_DEBUG !== true) {
    return;
  }

  console.debug("[ENGLISH HUB speech]", event, {
    ...details,
    ...getFlashcardSpeechQueueState()
  });
}

function clearFlashcardSpeechTimers() {
  window.clearTimeout(flashcardVoiceLoadTimeout);
  window.clearTimeout(flashcardSpeakStartTimeout);
  window.clearTimeout(flashcardSpeechStartTimeout);
  window.clearTimeout(flashcardSpeechEndTimeout);
  flashcardVoiceLoadTimeout = undefined;
  flashcardSpeakStartTimeout = undefined;
  flashcardSpeechStartTimeout = undefined;
  flashcardSpeechEndTimeout = undefined;
}

function stopFlashcardSpeech(clearStatus = true) {
  const hadOwnedSpeech = Boolean(
    flashcardActiveUtterance || queuedFlashcardSpeech
  );
  const cancelledToken = flashcardSpeechToken;
  flashcardSpeechToken += 1;
  pendingFlashcardSpeech = null;
  queuedFlashcardSpeech = null;
  clearFlashcardSpeechTimers();
  flashcardActiveUtterance = null;
  flashcardSpeechPhase = "idle";

  if (supportsSpeechSynthesis && hadOwnedSpeech) {
    logFlashcardSpeech("cancel-requested", { token: cancelledToken });
    try {
      window.speechSynthesis.cancel();
      logFlashcardSpeech("cancel-returned", { token: cancelledToken });
    } catch (error) {
      console.error("Không thể dừng phát âm Flashcard:", error);
    }
  }

  if (clearStatus) {
    setFlashcardSpeechStatus(
      supportsSpeechSynthesis
        ? ""
        : "Trình duyệt này không hỗ trợ phát âm tự động."
    );
  }
  updateFlashcardSpeakButton();
}

function getPreferredEnglishVoice(voices) {
  const englishVoices = voices.filter((voice) =>
    typeof voice.lang === "string" &&
    /^en(?:-|$)/i.test(voice.lang)
  );
  const normalizedLanguage = (voice) => voice.lang.toLowerCase().replace("_", "-");

  return englishVoices.find((voice) => normalizedLanguage(voice) === "en-us") ||
    englishVoices.find((voice) => normalizedLanguage(voice) === "en-gb") ||
    englishVoices[0] ||
    null;
}

function failFlashcardSpeech(token, utterance, message, error = "", word = "") {
  if (
    token !== flashcardSpeechToken ||
    (utterance && flashcardActiveUtterance !== utterance)
  ) {
    return;
  }

  clearFlashcardSpeechTimers();
  flashcardSpeechToken += 1;
  pendingFlashcardSpeech = null;
  queuedFlashcardSpeech = null;
  flashcardActiveUtterance = null;
  flashcardSpeechPhase = "idle";

  if (utterance) {
    try {
      window.speechSynthesis.cancel();
    } catch (cancelError) {
      console.error("Không thể dừng lượt phát âm bị lỗi:", cancelError);
    }
  }

  logFlashcardSpeech("failed", {
    token,
    word: utterance?.text || word,
    error
  });
  setFlashcardSpeechStatus(message);
  updateFlashcardSpeakButton();
}

function startFlashcardSpeech(text, token, voice) {
  if (
    token !== flashcardSpeechToken ||
    flashcardSession.hidden ||
    flashcardFlipped ||
    flashcardDeck[flashcardIndex]?.word.en !== text
  ) {
    return;
  }

  queuedFlashcardSpeech = { text, token, voice };
  flashcardSpeechPhase = "preparing";
  setFlashcardSpeechStatus(`Đang chuẩn bị phát âm “${text}”...`);
  updateFlashcardSpeakButton();
  logFlashcardSpeech("request-queued", {
    token,
    word: text,
    voice: voice.name,
    voiceLanguage: voice.lang
  });

  flashcardSpeakStartTimeout = window.setTimeout(() => {
    flashcardSpeakStartTimeout = undefined;
    const request = queuedFlashcardSpeech;
    if (
      !request ||
      request.token !== flashcardSpeechToken ||
      flashcardSession.hidden ||
      flashcardFlipped ||
      flashcardDeck[flashcardIndex]?.word.en !== request.text
    ) {
      return;
    }

    queuedFlashcardSpeech = null;
    const queueState = getFlashcardSpeechQueueState();
    if (queueState?.speaking || queueState?.pending) {
      failFlashcardSpeech(
        request.token,
        null,
        "Trình duyệt vẫn đang xử lý lượt đọc trước. Hãy thử lại.",
        "speech-queue-busy",
        request.text
      );
      return;
    }

    let utterance;
    try {
      utterance = new window.SpeechSynthesisUtterance(request.text);
      utterance.voice = request.voice;
      utterance.lang = request.voice.lang;
    } catch (error) {
      console.error("Không thể tạo lượt phát âm Flashcard:", error);
      failFlashcardSpeech(
        request.token,
        null,
        "Không thể chuẩn bị phát âm từ này. Hãy thử lại.",
        error.message,
        request.text
      );
      return;
    }

    flashcardActiveUtterance = utterance;
    flashcardSpeechPhase = "queued";

    utterance.onstart = () => {
      if (
        request.token !== flashcardSpeechToken ||
        flashcardActiveUtterance !== utterance
      ) {
        return;
      }

      window.clearTimeout(flashcardSpeechStartTimeout);
      flashcardSpeechStartTimeout = undefined;
      flashcardSpeechPhase = "speaking";
      setFlashcardSpeechStatus(`Đang phát âm “${request.text}”...`, "speaking");
      updateFlashcardSpeakButton();
      logFlashcardSpeech("onstart", {
        token: request.token,
        word: request.text,
        voice: request.voice.name,
        voiceLanguage: request.voice.lang
      });

      flashcardSpeechEndTimeout = window.setTimeout(() => {
        failFlashcardSpeech(
          request.token,
          utterance,
          "Phát âm bị gián đoạn. Hãy thử lại.",
          "end-timeout"
        );
      }, FLASHCARD_SPEECH_END_TIMEOUT_MS);
    };
    utterance.onend = () => {
      if (
        request.token !== flashcardSpeechToken ||
        flashcardActiveUtterance !== utterance
      ) {
        return;
      }

      clearFlashcardSpeechTimers();
      flashcardActiveUtterance = null;
      flashcardSpeechPhase = "idle";
      setFlashcardSpeechStatus("Đã phát âm xong.");
      updateFlashcardSpeakButton();
      logFlashcardSpeech("onend", {
        token: request.token,
        word: request.text,
        voice: request.voice.name,
        voiceLanguage: request.voice.lang
      });
    };
    utterance.onerror = (event) => {
      if (
        request.token !== flashcardSpeechToken ||
        flashcardActiveUtterance !== utterance
      ) {
        return;
      }

      console.error("Lỗi phát âm Flashcard:", event.error || "Không rõ nguyên nhân.");
      logFlashcardSpeech("onerror", {
        token: request.token,
        word: request.text,
        voice: request.voice.name,
        voiceLanguage: request.voice.lang,
        error: event.error || "unknown"
      });
      failFlashcardSpeech(
        request.token,
        utterance,
        "Không thể phát âm từ này. Hãy thử lại.",
        event.error || "unknown"
      );
    };

    flashcardSpeechStartTimeout = window.setTimeout(() => {
      failFlashcardSpeech(
        request.token,
        utterance,
        "Trình duyệt không bắt đầu phát âm. Hãy thử lại.",
        "start-timeout"
      );
    }, FLASHCARD_SPEECH_START_TIMEOUT_MS);

    logFlashcardSpeech("speak-called", {
      token: request.token,
      word: request.text,
      voice: request.voice.name,
      voiceLanguage: request.voice.lang
    });
    try {
      window.speechSynthesis.speak(utterance);
    } catch (error) {
      console.error("Không thể bắt đầu phát âm Flashcard:", error);
      failFlashcardSpeech(
        request.token,
        utterance,
        "Không thể phát âm từ này. Hãy thử lại.",
        error.message
      );
    }
  }, FLASHCARD_SPEECH_CANCEL_SETTLE_MS);
}

function handleFlashcardVoiceLoadTimeout(token) {
  if (token !== flashcardSpeechToken || !pendingFlashcardSpeech) {
    return;
  }

  pendingFlashcardSpeech = null;
  flashcardSpeechPhase = "idle";
  flashcardVoiceLoadTimeout = undefined;
  logFlashcardSpeech("voices-timeout", { token });
  setFlashcardSpeechStatus("Danh sách giọng đọc chưa sẵn sàng. Hãy thử lại.");
  updateFlashcardSpeakButton();
}

function handleFlashcardVoicesChanged() {
  let voices;
  try {
    voices = window.speechSynthesis.getVoices();
  } catch (error) {
    if (!pendingFlashcardSpeech) {
      console.error("Không thể tải danh sách giọng đọc:", error);
      return;
    }

    pendingFlashcardSpeech = null;
    clearFlashcardSpeechTimers();
    flashcardSpeechPhase = "idle";
    console.error("Không thể tải danh sách giọng đọc:", error);
    setFlashcardSpeechStatus("Không thể tải danh sách giọng đọc tiếng Anh.");
    updateFlashcardSpeakButton();
    return;
  }

  logFlashcardSpeech("voices-changed", { voiceCount: voices.length });
  if (!pendingFlashcardSpeech) {
    return;
  }

  if (voices.length === 0) {
    return;
  }

  const pendingRequest = pendingFlashcardSpeech;
  pendingFlashcardSpeech = null;
  window.clearTimeout(flashcardVoiceLoadTimeout);
  flashcardVoiceLoadTimeout = undefined;

  const voice = getPreferredEnglishVoice(voices);
  if (!voice) {
    flashcardSpeechPhase = "idle";
    logFlashcardSpeech("no-english-voice", {
      token: pendingRequest.token,
      voiceCount: voices.length
    });
    setFlashcardSpeechStatus("Không tìm thấy giọng đọc tiếng Anh (en-US, en-GB hoặc en).");
    updateFlashcardSpeakButton();
    return;
  }

  logFlashcardSpeech("voice-selected", {
    token: pendingRequest.token,
    word: pendingRequest.text,
    voice: voice.name,
    voiceLanguage: voice.lang
  });
  startFlashcardSpeech(pendingRequest.text, pendingRequest.token, voice);
}

function speakCurrentFlashcardWord() {
  if (!supportsSpeechSynthesis) {
    setFlashcardSpeechStatus("Trình duyệt này không hỗ trợ phát âm tự động.");
    return;
  }

  const entry = flashcardDeck[flashcardIndex];
  if (!entry || flashcardFlipped) {
    return;
  }

  stopFlashcardSpeech();
  const token = flashcardSpeechToken;
  const text = entry.word.en;
  logFlashcardSpeech("request", { token, word: text });
  let voices;

  try {
    voices = window.speechSynthesis.getVoices();
  } catch (error) {
    console.error("Không thể tải danh sách giọng đọc:", error);
    logFlashcardSpeech("get-voices-error", {
      token,
      word: text,
      error: error.message
    });
    setFlashcardSpeechStatus("Không thể tải danh sách giọng đọc tiếng Anh.");
    updateFlashcardSpeakButton();
    return;
  }

  if (voices.length === 0) {
    pendingFlashcardSpeech = { text, token };
    flashcardSpeechPhase = "preparing";
    setFlashcardSpeechStatus("Đang chuẩn bị...");
    updateFlashcardSpeakButton();
    logFlashcardSpeech("waiting-for-voices", {
      token,
      word: text,
      voiceCount: 0
    });
    flashcardVoiceLoadTimeout = window.setTimeout(() => {
      handleFlashcardVoiceLoadTimeout(token);
    }, 3000);
    return;
  }

  const voice = getPreferredEnglishVoice(voices);
  if (!voice) {
    flashcardSpeechPhase = "idle";
    logFlashcardSpeech("no-english-voice", {
      token,
      word: text,
      voiceCount: voices.length
    });
    setFlashcardSpeechStatus("Không tìm thấy giọng đọc tiếng Anh (en-US, en-GB hoặc en).");
    updateFlashcardSpeakButton();
    return;
  }

  logFlashcardSpeech("voice-selected", {
    token,
    word: text,
    voice: voice.name,
    voiceLanguage: voice.lang,
    voiceCount: voices.length
  });
  startFlashcardSpeech(text, token, voice);
}

function initializeFlashcardSpeech() {
  if (!supportsSpeechSynthesis) {
    setFlashcardSpeechStatus("Trình duyệt này không hỗ trợ phát âm tự động.");
    updateFlashcardSpeakButton();
    return;
  }

  const speechSynthesis = window.speechSynthesis;
  if (typeof speechSynthesis.addEventListener === "function") {
    speechSynthesis.addEventListener("voiceschanged", handleFlashcardVoicesChanged);
  } else {
    speechSynthesis.onvoiceschanged = handleFlashcardVoicesChanged;
  }

  try {
    const voices = speechSynthesis.getVoices();
    logFlashcardSpeech("initialized", { voiceCount: voices.length });
  } catch (error) {
    console.error("Không thể tải danh sách giọng đọc:", error);
    setFlashcardSpeechStatus("Không thể tải danh sách giọng đọc tiếng Anh.");
  }
  updateFlashcardSpeakButton();
}

function setFlashcardFlipped(flipped) {
  if (flipped) {
    stopFlashcardSpeech();
  }

  flashcardFlipped = flipped;
  flashcardCard.classList.toggle("is-flipped", flipped);
  flashcardCard.setAttribute("aria-pressed", String(flipped));
  flashcardFront.setAttribute("aria-hidden", String(flipped));
  flashcardBack.setAttribute("aria-hidden", String(!flipped));

  const entry = flashcardDeck[flashcardIndex];
  if (!entry) {
    flashcardCard.setAttribute("aria-label", "Flashcard không có dữ liệu.");
    return;
  }

  flashcardCard.setAttribute(
    "aria-label",
    flipped
      ? `${entry.word.vi}. Chủ đề: ${entry.topic.title_en}. Nhấn để xem từ tiếng Anh.`
      : `${entry.word.en}. ${entry.word.type}. ${entry.word.ipa}. Nhấn để xem nghĩa tiếng Việt.`
  );
  updateFlashcardSpeakButton();
}

function updateFlashcardLearnedButton() {
  const entry = flashcardDeck[flashcardIndex];
  if (!entry) {
    flashcardLearnedButton.hidden = true;
    flashcardLearnedButton.disabled = true;
    flashcardLearnedButton.classList.remove("is-learned");
    flashcardLearnedButton.setAttribute("aria-pressed", "false");
    flashcardLearnedButton.setAttribute("aria-label", "Đánh dấu từ này đã học");
    flashcardLearnedButton.textContent = "Đánh dấu đã học";
    return;
  }

  const isLearned = hasLearnedWord(entry.topic.id, entry.word.en);
  flashcardLearnedButton.hidden = false;
  flashcardLearnedButton.disabled = false;
  flashcardLearnedButton.classList.toggle("is-learned", isLearned);
  flashcardLearnedButton.setAttribute("aria-pressed", String(isLearned));
  flashcardLearnedButton.setAttribute(
    "aria-label",
    isLearned
      ? "Đã học. Nhấn để bỏ đánh dấu."
      : "Đánh dấu từ này đã học"
  );
  flashcardLearnedButton.textContent = isLearned
    ? "Đã học ✓ · Bỏ đánh dấu"
    : "Đánh dấu đã học";
}

function renderFlashcardCard() {
  const entry = flashcardDeck[flashcardIndex];
  if (!entry) {
    flashcardPosition.textContent = "0 / 0";
    flashcardPrevious.disabled = true;
    flashcardNext.disabled = true;
    updateFlashcardLearnedButton();
    updateFlashcardSpeakButton();
    return;
  }

  flashcardWordEn.textContent = entry.word.en;
  flashcardWordType.textContent = entry.word.type;
  flashcardWordIpa.textContent = entry.word.ipa;
  flashcardWordMeaning.textContent = entry.word.vi;
  flashcardWordTopic.textContent =
    `${entry.topic.title_en} · ${entry.topic.title_vi}`;
  flashcardPosition.textContent =
    `${(flashcardIndex + 1).toLocaleString("vi-VN")} / ${flashcardDeck.length.toLocaleString("vi-VN")}`;
  flashcardPrevious.disabled = flashcardIndex === 0;
  flashcardNext.disabled = flashcardIndex === flashcardDeck.length - 1;
  updateFlashcardLearnedButton();
  setFlashcardFlipped(false);
}

function renderFlashcardSet() {
  stopFlashcardSpeech();
  const selectedValue = flashcardTopicSelect.value || "all";
  const loadedIds = new Set(loadedTopicData.map((topic) => topic.id));
  const unavailableTopics = indexedTopics.filter(
    (topic) => !loadedIds.has(topic.id)
  );
  const warningMessages = [];
  flashcardDeck = [];
  flashcardIndex = 0;
  flashcardEmpty.hidden = true;
  flashcardEmpty.textContent = "";

  if (selectedValue === "all") {
    loadedTopicData.forEach((topic) => {
      topic.words.forEach((word) => {
        flashcardDeck.push({ word, topic });
      });
    });
  } else {
    const topic = indexedTopics.find(
      (item) => String(item.id) === selectedValue
    );
    const topicData = loadedTopicData.find(
      (item) => String(item.id) === selectedValue
    );

    if (!topicData) {
      flashcardEmpty.textContent = topic
        ? `Không thể bắt đầu: chủ đề ${topic.title_en} chưa tải được dữ liệu.`
        : "Không tìm thấy chủ đề hợp lệ trong index.json.";
      flashcardEmpty.hidden = false;
    } else {
      topicData.words.forEach((word) => {
        flashcardDeck.push({ word, topic: topicData });
      });
    }
  }

  if (indexHasInvalidTopics) {
    warningMessages.push(
      "Một số mục trong index.json không hợp lệ nên thư viện có thể chưa đầy đủ."
    );
  }
  if (unavailableTopics.length > 0) {
    const unavailableNames = unavailableTopics
      .map((topic) => topic.title_en)
      .join(", ");
    warningMessages.push(
      `Chưa tải được ${unavailableTopics.length} chủ đề (${unavailableNames}). Bộ hiện tại có ${flashcardDeck.length.toLocaleString("vi-VN")} thẻ từ dữ liệu đã tải.`
    );
  }

  flashcardDataWarning.textContent = warningMessages.join(" ");
  flashcardDataWarning.hidden = warningMessages.length === 0;
  flashcardDeckCount.textContent =
    `${flashcardDeck.length.toLocaleString("vi-VN")} thẻ` +
    (selectedValue === "all"
      ? ` · ${loadedTopicData.length.toLocaleString("vi-VN")} chủ đề đã tải`
      : "");
  flashcardStage.hidden = flashcardDeck.length === 0;

  if (flashcardDeck.length === 0 && flashcardEmpty.hidden) {
    flashcardEmpty.textContent = unavailableTopics.length > 0
      ? "Chưa có thẻ khả dụng trong bộ từ đã chọn."
      : "Chủ đề này hiện chưa có từ vựng hợp lệ để hiển thị.";
    flashcardEmpty.hidden = false;
  }

  renderFlashcardCard();
}

function getScrollBehavior() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

function focusAvailableElement(element) {
  if (
    !(element instanceof HTMLElement) ||
    !element.isConnected ||
    element.matches(":disabled") ||
    element.closest("[hidden]") ||
    element.getClientRects().length === 0
  ) {
    return false;
  }

  element.focus();
  return document.activeElement === element;
}

function restoreToolFocus(opener) {
  if (!focusAvailableElement(opener)) {
    focusAvailableElement(document.querySelector("#learning-tools-title"));
  }
}

async function openFlashcards(event) {
  flashcardOpener = event.currentTarget;
  stopFlashcardSpeech();
  const requestId = ++flashcardRequestId;
  flashcardSession.hidden = false;
  flashcardTopicSelect.disabled = true;
  flashcardStage.hidden = true;
  flashcardLearnedButton.hidden = true;
  flashcardLearnedButton.disabled = true;
  flashcardEmpty.hidden = false;
  flashcardEmpty.textContent = "Đang chuẩn bị bộ từ vựng...";
  flashcardDataWarning.hidden = true;
  flashcardDeckCount.textContent = "Đang tải dữ liệu...";
  flashcardPosition.textContent = "0 / 0";
  flashcardPrevious.disabled = true;
  flashcardNext.disabled = true;
  flashcardSession.scrollIntoView({
    behavior: getScrollBehavior(),
    block: "start"
  });
  focusAvailableElement(document.querySelector("#flashcard-session-title"));

  if (topicsLoadPromise) {
    await topicsLoadPromise;
  }
  if (requestId !== flashcardRequestId) {
    return;
  }

  if (indexedTopics.length === 0) {
    updateFlashcardTopicOptions();
    flashcardDeck = [];
    flashcardDeckCount.textContent = "0 thẻ";
    flashcardEmpty.textContent =
      "Không tải được danh sách chủ đề từ index.json nên chưa thể mở Flashcard.";
    flashcardEmpty.hidden = false;
    flashcardDataWarning.hidden = false;
    flashcardDataWarning.textContent =
      "Dữ liệu thư viện chưa sẵn sàng. Hãy kiểm tra index.json và thử tải lại trang.";
    return;
  }

  const loadedIds = new Set(loadedTopicData.map((topic) => topic.id));
  const missingTopics = indexedTopics.filter(
    (topic) => !loadedIds.has(topic.id)
  );
  const vocabulary = await loadVocabulary(missingTopics);
  mergeLoadedTopicData(vocabulary.topics);
  if (requestId !== flashcardRequestId) {
    return;
  }

  updateVocabularyLoadMessages(vocabulary.errors);
  if (!librarySearchView.hidden) {
    updateLibraryTypeOptions();
    renderLibraryResults();
  }
  updateFlashcardTopicOptions();
  renderFlashcardSet();
}

function closeFlashcards() {
  stopFlashcardSpeech();
  flashcardRequestId += 1;
  flashcardSession.hidden = true;
  document.querySelector("#flashcards").scrollIntoView({
    behavior: getScrollBehavior(),
    block: "start"
  });
  const opener = flashcardOpener;
  flashcardOpener = null;
  restoreToolFocus(opener);
}

function normalizeQuizText(value) {
  return value
    .normalize("NFC")
    .trim()
    .replace(/\s+/g, " ")
    .toLocaleLowerCase("vi-VN");
}

function shuffleQuizItems(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex],
      shuffled[index]
    ];
  }
  return shuffled;
}

function getQuizCandidatePool(topicValue = quizTopicSelect.value || "all") {
  const selectedTopics = topicValue === "all"
    ? loadedTopicData
    : loadedTopicData.filter((topic) => String(topic.id) === topicValue);
  const entries = selectedTopics.flatMap((topic) =>
    topic.words.map((word) => ({
      word,
      topic,
      englishKey: normalizeQuizText(word.en),
      meaningKey: normalizeQuizText(word.vi)
    }))
  );
  const sensesByEnglish = new Map();
  const sensesByTopic = new Map();
  const entriesByPair = new Map();

  entries.forEach((entry) => {
    if (!sensesByEnglish.has(entry.englishKey)) {
      sensesByEnglish.set(entry.englishKey, new Set());
    }
    sensesByEnglish.get(entry.englishKey).add(entry.meaningKey);

    if (!sensesByTopic.has(entry.topic.id)) {
      sensesByTopic.set(entry.topic.id, new Map());
    }
    const topicSenses = sensesByTopic.get(entry.topic.id);
    if (!topicSenses.has(entry.englishKey)) {
      topicSenses.set(entry.englishKey, new Set());
    }
    topicSenses.get(entry.englishKey).add(entry.meaningKey);

    const pairKey = JSON.stringify([entry.englishKey, entry.meaningKey]);
    if (!entriesByPair.has(pairKey)) {
      entriesByPair.set(pairKey, []);
    }
    entriesByPair.get(pairKey).push(entry);
  });

  const distinctMeanings = new Map();
  entries.forEach((entry) => {
    if (
      entry.meaningKey === "" ||
      [...sensesByEnglish.entries()].some(([englishKey, meanings]) =>
        englishKey !== entry.englishKey &&
        meanings.has(entry.meaningKey)
      )
    ) {
      return;
    }
    if (!distinctMeanings.has(entry.meaningKey)) {
      distinctMeanings.set(entry.meaningKey, entry.word.vi);
    }
  });

  const candidates = [];
  entriesByPair.forEach((pairEntries) => {
    const { englishKey, meaningKey } = pairEntries[0];
    const englishSenses = sensesByEnglish.get(englishKey);
    const isAmbiguous = englishSenses.size > 1;
    let contextEntry = null;

    if (isAmbiguous) {
      contextEntry = pairEntries.find((entry) =>
        sensesByTopic.get(entry.topic.id).get(englishKey).size === 1
      );
      if (!contextEntry) {
        return;
      }
    }

    const referenceEntry = contextEntry || pairEntries[0];
    const distractors = [];
    distinctMeanings.forEach((meaning, otherMeaningKey) => {
      if (!englishSenses.has(otherMeaningKey)) {
        distractors.push(meaning);
      }
    });

    if (distractors.length < 3) {
      return;
    }

    const contextTopic = contextEntry ? contextEntry.topic : null;
    candidates.push({
      key: JSON.stringify([
        englishKey,
        meaningKey,
        contextTopic ? contextTopic.id : ""
      ]),
      word: referenceEntry.word,
      topic: referenceEntry.topic,
      meaning: referenceEntry.word.vi,
      meaningKey,
      distractors,
      contextTopic
    });
  });

  return candidates;
}

function updateQuizTopicOptions() {
  const selectedValue = quizTopicSelect.value || "all";
  quizTopicSelect.replaceChildren();

  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "Toàn bộ thư viện";
  quizTopicSelect.append(allOption);

  const loadedIds = new Set(loadedTopicData.map((topic) => topic.id));
  indexedTopics.forEach((topic) => {
    const option = document.createElement("option");
    option.value = String(topic.id);
    option.textContent = `${topic.title_en} · ${topic.title_vi}${
      loadedIds.has(topic.id) ? "" : " (chưa tải)"
    }`;
    quizTopicSelect.append(option);
  });

  quizTopicSelect.value = [...quizTopicSelect.options]
    .some((option) => option.value === selectedValue)
    ? selectedValue
    : "all";
  quizTopicSelect.disabled = indexedTopics.length === 0;
}

function updateQuizSetup() {
  const candidates = getQuizCandidatePool();
  const requestedCount = Number(quizQuestionCount.value);
  const loadedIds = new Set(loadedTopicData.map((topic) => topic.id));
  const unavailableTopics = indexedTopics.filter(
    (topic) => !loadedIds.has(topic.id)
  );
  const warnings = [];

  if (indexHasInvalidTopics) {
    warnings.push("Một số mục trong index.json không hợp lệ.");
  }
  if (unavailableTopics.length > 0) {
    warnings.push(
      `Không tải được ${unavailableTopics.length}/${indexedTopics.length} chủ đề (${unavailableTopics.map((topic) => topic.title_en).join(", ")}). Quiz chỉ dùng dữ liệu đã tải thành công.`
    );
  }
  quizDataWarning.textContent = warnings.join(" ");
  quizDataWarning.hidden = warnings.length === 0;

  quizAvailability.textContent = candidates.length > 0
    ? `Có thể tạo tối đa ${candidates.length.toLocaleString("vi-VN")} câu hỏi hợp lệ trong phạm vi này.`
    : "Chưa có đủ dữ liệu hợp lệ để tạo câu hỏi trong phạm vi này.";
  quizSetupMessage.hidden = true;
  quizSetupMessage.textContent = "";

  if (requestedCount > candidates.length) {
    quizSetupMessage.textContent =
      `Không đủ câu hỏi. Hiện chỉ có thể tạo tối đa ${candidates.length.toLocaleString("vi-VN")} câu trong phạm vi đã chọn.`;
    quizSetupMessage.hidden = false;
  }
  quizBeginButton.disabled =
    indexedTopics.length === 0 || requestedCount > candidates.length;
}

async function openQuiz(event) {
  quizOpener = event.currentTarget;
  const requestId = ++quizRequestId;
  quizSession.hidden = false;
  quizSetup.hidden = false;
  quizPlay.hidden = true;
  quizResults.hidden = true;
  quizTopicSelect.disabled = true;
  quizAvailability.textContent = "Đang chuẩn bị dữ liệu trắc nghiệm...";
  quizSetupMessage.hidden = true;
  quizDataWarning.hidden = true;
  quizBeginButton.disabled = true;
  quizSession.scrollIntoView({
    behavior: getScrollBehavior(),
    block: "start"
  });

  if (topicsLoadPromise) {
    await topicsLoadPromise;
  }
  if (requestId !== quizRequestId) {
    return;
  }

  if (indexedTopics.length === 0) {
    updateQuizTopicOptions();
    quizAvailability.textContent =
      "Không tải được danh sách chủ đề từ index.json nên chưa thể tạo bài trắc nghiệm.";
    quizDataWarning.textContent =
      "Hãy kiểm tra index.json và thử tải lại trang.";
    quizDataWarning.hidden = false;
    return;
  }

  const loadedIds = new Set(loadedTopicData.map((topic) => topic.id));
  const missingTopics = indexedTopics.filter(
    (topic) => !loadedIds.has(topic.id)
  );
  const vocabulary = await loadVocabulary(missingTopics);
  mergeLoadedTopicData(vocabulary.topics);
  if (requestId !== quizRequestId) {
    return;
  }

  updateVocabularyLoadMessages(vocabulary.errors);
  updateQuizTopicOptions();
  updateQuizSetup();
  document.querySelector("#quiz-setup-title").focus();
}

function closeQuiz() {
  quizRequestId += 1;
  quizSession.hidden = true;
  document.querySelector("#quiz").scrollIntoView({
    behavior: getScrollBehavior(),
    block: "start"
  });
  const opener = quizOpener;
  quizOpener = null;
  restoreToolFocus(opener);
}

function showQuizSetup() {
  quizSetup.hidden = false;
  quizPlay.hidden = true;
  quizResults.hidden = true;
  updateQuizSetup();
  document.querySelector("#quiz-setup-title").focus();
}

function beginQuiz() {
  const requestedCount = Number(quizQuestionCount.value);
  const candidates = getQuizCandidatePool();
  if (candidates.length < requestedCount) {
    updateQuizSetup();
    return false;
  }

  let selectedQuestions = shuffleQuizItems(candidates).slice(0, requestedCount);
  const previousKeys = new Set(quizLastQuestionKeys);
  const repeatsPreviousSet =
    selectedQuestions.length === quizLastQuestionKeys.length &&
    selectedQuestions.every((question) => previousKeys.has(question.key));

  if (repeatsPreviousSet && candidates.length > requestedCount) {
    const replacement = shuffleQuizItems(
      candidates.filter((question) => !previousKeys.has(question.key))
    )[0];
    selectedQuestions[requestedCount - 1] = replacement;
    selectedQuestions = shuffleQuizItems(selectedQuestions);
  }

  if (
    selectedQuestions.length > 1 &&
    selectedQuestions.every(
      (question, index) => question.key === quizLastQuestionOrder[index]
    )
  ) {
    selectedQuestions.push(selectedQuestions.shift());
  }

  quizLastQuestionKeys = selectedQuestions.map((question) => question.key);
  quizLastQuestionOrder = [...quizLastQuestionKeys];
  quizQuestions = selectedQuestions.map((question) => {
    const options = shuffleQuizItems([
      question.meaning,
      ...shuffleQuizItems(question.distractors).slice(0, 3)
    ]);
    return {
      ...question,
      options,
      correctAnswerIndex: options.indexOf(question.meaning)
    };
  });
  quizQuestionIndex = 0;
  quizCorrectCount = 0;
  quizAnswered = false;
  const selectedScope = quizTopicSelect.value || "all";
  const loadedTopicIds = new Set(
    loadedTopicData.map((topic) => String(topic.id))
  );
  const topicIdsUsed = indexedTopics
    .filter((topic) => loadedTopicIds.has(String(topic.id)))
    .map((topic) => String(topic.id));
  quizAttempt = {
    scope: selectedScope === "all" ? "all" : "topic",
    topicId: selectedScope === "all" ? null : selectedScope,
    topicIdsUsed,
    dataComplete:
      selectedScope === "all" &&
      !indexHasInvalidTopics &&
      topicIdsUsed.length === indexedTopics.length,
    questionCount: quizQuestions.length,
    completionRecorded: false
  };
  quizSetup.hidden = true;
  quizResults.hidden = true;
  quizPlay.hidden = false;
  renderQuizQuestion();
  quizQuestionWord.focus();
  return true;
}

function renderQuizQuestion() {
  const question = quizQuestions[quizQuestionIndex];
  quizAnswered = false;
  quizPosition.textContent =
    `Câu ${(quizQuestionIndex + 1).toLocaleString("vi-VN")} / ${quizQuestions.length.toLocaleString("vi-VN")}`;
  quizScore.textContent = `Đúng: ${quizCorrectCount.toLocaleString("vi-VN")}`;
  quizProgress.max = quizQuestions.length;
  quizProgress.value = quizQuestionIndex + 1;
  quizContext.textContent = question.contextTopic
    ? `Ngữ cảnh: ${question.contextTopic.title_en} · ${question.contextTopic.title_vi}`
    : "";
  quizContext.hidden = !question.contextTopic;
  quizQuestionWord.textContent = question.word.en;
  quizOptionButtons.forEach((button, index) => {
    button.textContent = question.options[index];
    button.disabled = false;
    button.classList.remove("is-correct", "is-incorrect");
    button.setAttribute("aria-pressed", "false");
  });
  quizFeedback.hidden = true;
  quizFeedbackResult.classList.remove("is-incorrect");
  quizFeedbackTopic.hidden = true;
  quizNextButton.hidden = true;
  quizNextButton.textContent =
    quizQuestionIndex === quizQuestions.length - 1
      ? "Xem kết quả"
      : "Câu tiếp theo";
}

function answerQuizQuestion(selectedIndex) {
  if (quizAnswered) {
    return;
  }

  const question = quizQuestions[quizQuestionIndex];
  if (!question || !quizOptionButtons[selectedIndex]) {
    return;
  }

  quizAnswered = true;
  const isCorrect = selectedIndex === question.correctAnswerIndex;
  if (isCorrect) {
    quizCorrectCount += 1;
  }

  quizOptionButtons.forEach((button, index) => {
    button.disabled = true;
    button.setAttribute("aria-pressed", String(index === selectedIndex));
    if (index === question.correctAnswerIndex) {
      button.classList.add("is-correct");
    } else if (index === selectedIndex) {
      button.classList.add("is-incorrect");
    }
  });

  quizScore.textContent = `Đúng: ${quizCorrectCount.toLocaleString("vi-VN")}`;
  quizFeedbackResult.textContent = isCorrect
    ? "Chính xác!"
    : "Chưa chính xác.";
  quizFeedbackResult.classList.toggle("is-incorrect", !isCorrect);
  quizFeedbackMeaning.textContent =
    `${question.word.en}: ${question.meaning}`;
  quizFeedbackDetails.textContent =
    `IPA: ${question.word.ipa} · Loại từ: ${question.word.type}`;
  quizFeedbackTopic.textContent = question.contextTopic
    ? `Ngữ cảnh: ${question.contextTopic.title_en} · ${question.contextTopic.title_vi}`
    : "";
  quizFeedbackTopic.hidden = !question.contextTopic;
  quizFeedback.hidden = false;
  quizNextButton.hidden = false;
}

function showQuizResults() {
  if (
    !quizAttempt ||
    quizAttempt.completionRecorded ||
    quizQuestions.length === 0 ||
    quizQuestionIndex !== quizQuestions.length - 1 ||
    !quizAnswered ||
    quizAttempt.questionCount !== quizQuestions.length
  ) {
    return;
  }

  const total = quizQuestions.length;
  const incorrectCount = total - quizCorrectCount;
  const accuracy = total === 0 ? 0 : Math.round((quizCorrectCount / total) * 100);
  quizAttempt.completionRecorded = true;
  const result = {
    scope: quizAttempt.scope,
    topicId: quizAttempt.topicId,
    questionCount: total,
    correctCount: quizCorrectCount,
    percentage: accuracy,
    completedAt: new Date().toISOString()
  };
  if (quizAttempt.scope === "all") {
    result.topicIdsUsed = [...quizAttempt.topicIdsUsed];
    result.dataComplete = quizAttempt.dataComplete;
  }
  recordQuizCompletion(result);

  quizPlay.hidden = true;
  quizResults.hidden = false;
  quizResultTotal.textContent = `Tổng số câu: ${total.toLocaleString("vi-VN")}`;
  quizResultScore.textContent =
    `Đúng: ${quizCorrectCount.toLocaleString("vi-VN")} · Sai: ${incorrectCount.toLocaleString("vi-VN")}`;
  quizResultPercent.textContent = `${accuracy}% chính xác`;
  document.querySelector("#quiz-results-title").focus();
}

function advanceQuiz() {
  if (!quizAnswered) {
    return;
  }
  if (quizQuestionIndex === quizQuestions.length - 1) {
    showQuizResults();
    return;
  }
  quizQuestionIndex += 1;
  renderQuizQuestion();
  quizQuestionWord.focus();
}

async function loadTopics() {
  try {
    const response = await fetch("./index.json");
    if (!response.ok) {
      throw new Error(`Không thể tải index.json (HTTP ${response.status}).`);
    }

    const data = await response.json();
    if (!Array.isArray(data.topics)) {
      throw new Error("Dữ liệu index.json không có danh sách chủ đề hợp lệ.");
    }

    const topics = data.topics.filter((topic) =>
      topic &&
      typeof topic.title_en === "string" &&
      Number.isFinite(Number(topic.word_count))
    );

    indexedTopics = topics;
    indexHasInvalidTopics = topics.length !== data.topics.length;
    progressIndexState = "ready";
    progressVocabularyState = "loading";
    progressCatalogErrorMessage = "";
    renderTopics(topics);
    refreshProgressIfNeeded();

    const vocabulary = await loadVocabulary(topics);
    loadedTopicData = vocabulary.topics;
    progressVocabularyState =
      indexHasInvalidTopics || loadedTopicData.length !== indexedTopics.length
        ? "partial"
        : "ready";
    updateLoadedTopicStats();
    updateVocabularyLoadMessages(vocabulary.errors);
    renderProgressPage();
  } catch (error) {
    console.error("Không thể tải danh sách chủ đề:", error);
    progressIndexState = "error";
    progressVocabularyState = "partial";
    progressCatalogErrorMessage = error.message;
    topicTotal.textContent = "—";
    wordTotal.textContent = "—";
    topicCountLabel.textContent = "Chưa tải được dữ liệu";
    topicGrid.innerHTML = '<p class="empty-message">Không tải được danh sách chủ đề. Hãy mở website bằng Live Server trong VS Code.</p>';
    dataMessage.hidden = false;
    dataMessage.textContent = error.message;
    renderProgressPage();
  }
}

topicGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".topic-card[data-topic-id]");
  if (card) {
    openTopic(card.dataset.topicId);
  }
});

topicGrid.addEventListener("keydown", (event) => {
  const card = event.target.closest(".topic-card[data-topic-id]");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openTopic(card.dataset.topicId);
  }
});

document.querySelector("#back-to-topics").addEventListener("click", closeTopic);
wordSearchInput.addEventListener("input", () => {
  if (selectedTopic) {
    renderWords(selectedTopic, wordSearchInput.value);
  }
});

document.querySelector("#open-library-search").addEventListener("click", openLibrarySearch);
document.querySelector("#open-library-search-feature").addEventListener("click", openLibrarySearch);
document.querySelector("#back-from-library").addEventListener("click", closeLibrarySearch);
librarySearchInput.addEventListener("input", renderLibraryResults);
libraryTypeFilter.addEventListener("change", renderLibraryResults);
librarySortOrder.addEventListener("change", renderLibraryResults);

document.querySelector("#start-flashcards").addEventListener("click", openFlashcards);
document.querySelector("#close-flashcards").addEventListener("click", closeFlashcards);
flashcardLearnedButton.addEventListener("click", () => {
  const entry = flashcardDeck[flashcardIndex];
  if (!entry) {
    updateFlashcardLearnedButton();
    return;
  }

  if (hasLearnedWord(entry.topic.id, entry.word.en)) {
    unmarkWordLearned(entry.topic.id, entry.word.en);
  } else {
    markWordLearned(entry.topic.id, entry.word.en);
  }
  updateFlashcardLearnedButton();
});
flashcardTopicSelect.addEventListener("change", () => {
  stopFlashcardSpeech();
  renderFlashcardSet();
});
flashcardCard.addEventListener("click", () => {
  setFlashcardFlipped(!flashcardFlipped);
});
flashcardSpeakButton.addEventListener("click", speakCurrentFlashcardWord);
flashcardPrevious.addEventListener("click", () => {
  if (flashcardIndex > 0) {
    stopFlashcardSpeech();
    flashcardIndex -= 1;
    renderFlashcardCard();
  }
});
flashcardNext.addEventListener("click", () => {
  if (flashcardIndex < flashcardDeck.length - 1) {
    stopFlashcardSpeech();
    flashcardIndex += 1;
    renderFlashcardCard();
  }
});

document.querySelector("#open-quiz").addEventListener("click", openQuiz);
document.querySelector("#close-quiz").addEventListener("click", closeQuiz);
quizTopicSelect.addEventListener("change", updateQuizSetup);
quizQuestionCount.addEventListener("change", updateQuizSetup);
quizBeginButton.addEventListener("click", beginQuiz);
quizOptions.addEventListener("click", (event) => {
  const option = event.target.closest(".quiz-option");
  if (option && quizOptions.contains(option)) {
    answerQuizQuestion(Number(option.dataset.optionIndex));
  }
});
quizNextButton.addEventListener("click", advanceQuiz);
document.querySelector("#quiz-retry").addEventListener("click", beginQuiz);
document.querySelector("#quiz-return-to-setup").addEventListener("click", showQuizSetup);

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const navLinks = [...primaryNav.querySelectorAll(".nav-link")];
const navigationTargets = navLinks
  .map((link) => ({ link, target: document.querySelector(link.hash) }))
  .filter(({ target }) => target);
const libraryLink = navLinks.find((link) => link.hash === "#library");
const flashcardsLink = navLinks.find((link) => link.hash === "#flashcards");
const learningToolsSection = document.querySelector("#learning-tools");
let progressNavigationIsActive = false;

if (libraryLink && learningToolsSection) {
  navigationTargets.push({ link: libraryLink, target: learningToolsSection });
}
if (flashcardsLink && learningToolsSection) {
  navigationTargets.push({ link: flashcardsLink, target: learningToolsSection });
}

function setActiveNavigation(activeLink) {
  navLinks.forEach((link) => {
    const isActive = link === activeLink;
    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  const isProgressActive = activeLink?.hash === "#progress";
  if (isProgressActive && !progressNavigationIsActive) {
    renderProgressPage();
  }
  progressNavigationIsActive = isProgressActive;
}

function updateActiveNavigation() {
  const header = document.querySelector(".site-header");
  const activationLine = Math.max(
    header.getBoundingClientRect().height + 16,
    window.innerHeight * 0.55
  );
  const visibleTargetLine = header.getBoundingClientRect().bottom + 16;
  const visibleHashTarget = navigationTargets.find(({ link, target }) =>
    link.hash === window.location.hash &&
    target.getBoundingClientRect().bottom > visibleTargetLine &&
    target.getBoundingClientRect().top < window.innerHeight
  );

  if (visibleHashTarget) {
    setActiveNavigation(visibleHashTarget.link);
    return;
  }

  const reachedTargets = navigationTargets
    .map(({ link, target }) => ({ link, top: target.getBoundingClientRect().top }))
    .filter(({ top }) => top <= activationLine);

  if (reachedTargets.length === 0) {
    setActiveNavigation(navLinks[0]);
    return;
  }

  const currentTop = Math.max(...reachedTargets.map(({ top }) => top));
  const currentTargets = reachedTargets.filter(
    ({ top }) => Math.abs(top - currentTop) < 1
  );
  const hashTarget = currentTargets.find(
    ({ link }) => link.hash === window.location.hash
  );

  setActiveNavigation((hashTarget || currentTargets[0]).link);
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Mở menu" : "Đóng menu");
  primaryNav.classList.toggle("is-open", !isOpen);
});

primaryNav.addEventListener("click", (event) => {
  const link = event.target.closest(".nav-link");
  if (link) {
    setActiveNavigation(link);
  }

  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Mở menu");
    primaryNav.classList.remove("is-open");
  }
});

let navigationUpdateScheduled = false;
window.addEventListener("scroll", () => {
  if (navigationUpdateScheduled) {
    return;
  }

  navigationUpdateScheduled = true;
  window.requestAnimationFrame(() => {
    navigationUpdateScheduled = false;
    updateActiveNavigation();
  });
}, { passive: true });

window.addEventListener("hashchange", () => {
  updateActiveNavigation();
});

initializeProgressStorage();
updateActiveNavigation();
document.querySelector("#current-year").textContent = new Date().getFullYear();
initializeFlashcardSpeech();
topicsLoadPromise = loadTopics();
