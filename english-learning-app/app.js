// 英文學習 App 主程式 English Learning App

const STORE_KEY = "elapp_progress_v1";

const state = {
  deck: "basic",
  mode: "flashcard",
  // flashcard
  fcIndex: 0,
  fcFlipped: false,
  // quiz
  quizQ: null,
  quizAnswered: false,
  // spelling
  spellWord: null,
  progress: loadProgress(),
};

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || { learned: {}, correct: 0, total: 0 };
  } catch {
    return { learned: {}, correct: 0, total: 0 };
  }
}
function saveProgress() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state.progress));
  renderStats();
}

function currentWords() {
  return WORD_DECKS[state.deck].words;
}
function markLearned(word) {
  state.progress.learned[word] = true;
  saveProgress();
}
function recordAnswer(ok) {
  state.progress.total++;
  if (ok) state.progress.correct++;
  saveProgress();
}

// 發音 Text-to-speech
function speak(text) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = 0.9;
  speechSynthesis.speak(u);
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---------- Stats ----------
function renderStats() {
  const words = currentWords();
  const learnedCount = words.filter((w) => state.progress.learned[w.word]).length;
  const acc = state.progress.total ? Math.round((state.progress.correct / state.progress.total) * 100) : 0;
  document.getElementById("stat-learned").textContent = `${learnedCount}/${words.length}`;
  document.getElementById("stat-acc").textContent = `${acc}%`;
  document.getElementById("stat-answered").textContent = state.progress.total;
}

// ---------- Flashcard ----------
function renderFlashcard() {
  const words = currentWords();
  const w = words[state.fcIndex];
  const el = document.getElementById("flashcard");
  el.classList.toggle("flipped", state.fcFlipped);
  document.getElementById("fc-word").textContent = w.word;
  document.getElementById("fc-phonetic").textContent = w.phonetic;
  document.getElementById("fc-pos").textContent = w.pos;
  document.getElementById("fc-zh").textContent = `${w.pos} ${w.zh}`;
  document.getElementById("fc-example").textContent = w.example;
  document.getElementById("fc-example-zh").textContent = w.exampleZh;
  document.getElementById("fc-counter").textContent = `${state.fcIndex + 1} / ${words.length}`;
}
function flipCard() { state.fcFlipped = !state.fcFlipped; renderFlashcard(); }
function nextCard() {
  const words = currentWords();
  markLearned(words[state.fcIndex].word);
  state.fcIndex = (state.fcIndex + 1) % words.length;
  state.fcFlipped = false;
  renderFlashcard();
}
function prevCard() {
  const words = currentWords();
  state.fcIndex = (state.fcIndex - 1 + words.length) % words.length;
  state.fcFlipped = false;
  renderFlashcard();
}

// ---------- Quiz ----------
function newQuiz() {
  const words = currentWords();
  const answer = words[Math.floor(Math.random() * words.length)];
  const distractors = shuffle(words.filter((w) => w.word !== answer.word)).slice(0, 3);
  const options = shuffle([answer, ...distractors]);
  state.quizQ = { answer, options };
  state.quizAnswered = false;
  renderQuiz();
}
function renderQuiz() {
  const { answer, options } = state.quizQ;
  document.getElementById("quiz-word").textContent = answer.word;
  document.getElementById("quiz-phonetic").textContent = answer.phonetic;
  const box = document.getElementById("quiz-options");
  box.innerHTML = "";
  options.forEach((opt) => {
    const b = document.createElement("button");
    b.className = "option";
    b.textContent = `${opt.pos} ${opt.zh}`;
    b.onclick = () => answerQuiz(b, opt);
    box.appendChild(b);
  });
}
function answerQuiz(btn, opt) {
  if (state.quizAnswered) return;
  state.quizAnswered = true;
  const correct = opt.word === state.quizQ.answer.word;
  recordAnswer(correct);
  if (correct) markLearned(state.quizQ.answer.word);
  document.querySelectorAll("#quiz-options .option").forEach((b) => {
    b.disabled = true;
    if (b.textContent === `${state.quizQ.answer.pos} ${state.quizQ.answer.zh}`) b.classList.add("correct");
  });
  if (!correct) btn.classList.add("wrong");
}

// ---------- Spelling ----------
function newSpelling() {
  const words = currentWords();
  state.spellWord = words[Math.floor(Math.random() * words.length)];
  document.getElementById("spell-zh").textContent = `${state.spellWord.pos} ${state.spellWord.zh}`;
  document.getElementById("spell-phonetic").textContent = state.spellWord.phonetic;
  const inp = document.getElementById("spell-input");
  inp.value = "";
  inp.focus();
  document.getElementById("spell-feedback").textContent = "";
}
function checkSpelling() {
  const inp = document.getElementById("spell-input");
  const guess = inp.value.trim().toLowerCase();
  if (!guess) return;
  const fb = document.getElementById("spell-feedback");
  const correct = guess === state.spellWord.word.toLowerCase();
  recordAnswer(correct);
  if (correct) {
    markLearned(state.spellWord.word);
    fb.textContent = "✅ 答對了！Correct!";
    fb.className = "feedback good";
    setTimeout(newSpelling, 1000);
  } else {
    fb.textContent = `❌ 正確答案：${state.spellWord.word}`;
    fb.className = "feedback bad";
  }
}

// ---------- Tabs / Deck ----------
function switchMode(mode) {
  state.mode = mode;
  document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.mode === mode));
  document.querySelectorAll(".panel").forEach((p) => p.classList.toggle("active", p.id === `panel-${mode}`));
  if (mode === "flashcard") renderFlashcard();
  if (mode === "quiz") newQuiz();
  if (mode === "spelling") newSpelling();
}
function switchDeck(deck) {
  state.deck = deck;
  state.fcIndex = 0;
  state.fcFlipped = false;
  renderStats();
  switchMode(state.mode);
}

// ---------- Init ----------
function init() {
  const sel = document.getElementById("deck-select");
  Object.entries(WORD_DECKS).forEach(([key, d]) => {
    const o = document.createElement("option");
    o.value = key;
    o.textContent = d.name;
    sel.appendChild(o);
  });
  sel.onchange = (e) => switchDeck(e.target.value);

  document.querySelectorAll(".tab").forEach((t) => (t.onclick = () => switchMode(t.dataset.mode)));

  document.getElementById("flashcard").onclick = flipCard;
  document.getElementById("fc-prev").onclick = prevCard;
  document.getElementById("fc-next").onclick = nextCard;
  document.getElementById("fc-speak").onclick = (e) => { e.stopPropagation(); speak(currentWords()[state.fcIndex].word); };

  document.getElementById("quiz-speak").onclick = () => speak(state.quizQ.answer.word);
  document.getElementById("quiz-next").onclick = newQuiz;

  document.getElementById("spell-speak").onclick = () => speak(state.spellWord.word);
  document.getElementById("spell-check").onclick = checkSpelling;
  document.getElementById("spell-skip").onclick = newSpelling;
  document.getElementById("spell-input").addEventListener("keydown", (e) => { if (e.key === "Enter") checkSpelling(); });

  renderStats();
  switchMode("flashcard");
}

document.addEventListener("DOMContentLoaded", init);
