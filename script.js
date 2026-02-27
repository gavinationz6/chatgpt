const activities = [
  "Build a paper airplane and test 3 different wing designs.",
  "Do a 5-minute dance challenge and make up a new move.",
  "Create a comic strip with a superhero who solves homework problems.",
  "Go outside and collect 5 nature objects, then sort them by texture.",
  "Make a mini invention using only tape, paper, and a spoon.",
  "Try a one-minute plank, then write how your body feels."
];

const lessons = {
  science: {
    title: "Science: Ecosystems",
    text: "An ecosystem is a community of living and non-living things that interact. Plants make food from sunlight, animals eat plants or other animals, and decomposers recycle nutrients.",
    challenge: "Challenge: Draw a food chain with at least 4 links."
  },
  history: {
    title: "History: Ancient Civilizations",
    text: "Civilizations like Egypt and Mesopotamia formed near rivers because water helped farming, travel, and trade. Writing systems helped them keep records and laws.",
    challenge: "Challenge: Invent your own 5-symbol writing system and write a secret message."
  },
  coding: {
    title: "Coding: Algorithms",
    text: "An algorithm is a step-by-step set of instructions to solve a problem. Good algorithms are clear, ordered, and repeatable.",
    challenge: "Challenge: Write an algorithm for making the perfect sandwich."
  },
  writing: {
    title: "Writing: Strong Paragraphs",
    text: "A strong paragraph has a topic sentence, supporting details, and a conclusion. Transition words like 'first', 'next', and 'finally' help ideas flow.",
    challenge: "Challenge: Write a paragraph about your dream day using at least 2 transition words."
  }
};

const activityBtn = document.getElementById("activity-btn");
const activityOutput = document.getElementById("activity-output");

activityBtn.addEventListener("click", () => {
  const pick = activities[Math.floor(Math.random() * activities.length)];
  activityOutput.textContent = `Try this: ${pick}`;
});

const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");
const startQuizBtn = document.getElementById("start-quiz");
const submitBtn = document.getElementById("submit-answer");
const feedbackEl = document.getElementById("quiz-feedback");
const scoreEl = document.getElementById("quiz-score");

let currentAnswer = null;
let score = 0;

function newQuestion() {
  const a = Math.floor(Math.random() * 12) + 1;
  const b = Math.floor(Math.random() * 12) + 1;
  const op = Math.random() > 0.5 ? "+" : "×";
  currentAnswer = op === "+" ? a + b : a * b;
  questionEl.textContent = `What is ${a} ${op} ${b}?`;
  answerEl.value = "";
}

startQuizBtn.addEventListener("click", () => {
  score = 0;
  scoreEl.textContent = `Score: ${score}`;
  submitBtn.disabled = false;
  feedbackEl.textContent = "Go! Answer as many as you can.";
  newQuestion();
});

submitBtn.addEventListener("click", () => {
  const userAnswer = Number(answerEl.value);
  if (!Number.isFinite(userAnswer)) {
    feedbackEl.textContent = "Please type a number first.";
    return;
  }

  if (userAnswer === currentAnswer) {
    score += 1;
    feedbackEl.textContent = "Correct! 🔥";
  } else {
    feedbackEl.textContent = `Close! The answer was ${currentAnswer}.`;
  }
  scoreEl.textContent = `Score: ${score}`;
  newQuestion();
});

const memoryBoard = document.getElementById("memory-board");
const memoryStatus = document.getElementById("memory-status");
const resetMemoryBtn = document.getElementById("reset-memory");

let firstCard = null;
let lockBoard = false;
let matches = 0;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function buildMemoryBoard() {
  const icons = ["🚀", "⚽", "🎨", "🎵", "🧩", "🌟"];
  const deck = shuffle([...icons, ...icons]);
  memoryBoard.innerHTML = "";
  firstCard = null;
  lockBoard = false;
  matches = 0;
  memoryStatus.textContent = "Find all 6 pairs!";

  deck.forEach((icon) => {
    const card = document.createElement("button");
    card.className = "memory-card";
    card.dataset.icon = icon;
    card.textContent = "❓";

    card.addEventListener("click", () => {
      if (lockBoard || card.classList.contains("matched") || card === firstCard) {
        return;
      }

      card.textContent = icon;

      if (!firstCard) {
        firstCard = card;
        return;
      }

      if (firstCard.dataset.icon === card.dataset.icon) {
        firstCard.classList.add("matched");
        card.classList.add("matched");
        firstCard = null;
        matches += 1;
        if (matches === 6) {
          memoryStatus.textContent = "You matched every pair! 🏆";
        }
      } else {
        lockBoard = true;
        const prevCard = firstCard;
        firstCard = null;
        setTimeout(() => {
          prevCard.textContent = "❓";
          card.textContent = "❓";
          lockBoard = false;
        }, 600);
      }
    });

    memoryBoard.appendChild(card);
  });
}

resetMemoryBtn.addEventListener("click", buildMemoryBoard);
buildMemoryBoard();

const topicSelect = document.getElementById("topic-select");
const showTopicBtn = document.getElementById("show-topic");
const topicContent = document.getElementById("topic-content");

showTopicBtn.addEventListener("click", () => {
  const lesson = lessons[topicSelect.value];
  topicContent.innerHTML = `<strong>${lesson.title}</strong><br>${lesson.text}<br><em>${lesson.challenge}</em>`;
});

const scrambleWords = ["volcano", "fraction", "galaxy", "pyramid", "library", "journey", "kingdom", "mystery"];
const scrambleWordEl = document.getElementById("scramble-word");
const scrambleInputEl = document.getElementById("scramble-input");
const newScrambleBtn = document.getElementById("new-scramble");
const checkScrambleBtn = document.getElementById("check-scramble");
const scrambleFeedbackEl = document.getElementById("scramble-feedback");

let currentScrambleWord = "";

function scrambleWord(word) {
  return word
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("");
}

function newScrambleRound() {
  currentScrambleWord = scrambleWords[Math.floor(Math.random() * scrambleWords.length)];
  scrambleWordEl.textContent = `Scrambled word: ${scrambleWord(currentScrambleWord)}`;
  scrambleInputEl.value = "";
  scrambleFeedbackEl.textContent = "";
}

newScrambleBtn.addEventListener("click", newScrambleRound);
checkScrambleBtn.addEventListener("click", () => {
  const guess = scrambleInputEl.value.trim().toLowerCase();
  if (!guess) {
    scrambleFeedbackEl.textContent = "Type a guess first!";
    return;
  }

  if (guess === currentScrambleWord) {
    scrambleFeedbackEl.textContent = "Nice! You solved it 🎉";
  } else {
    scrambleFeedbackEl.textContent = "Not yet—try again!";
  }
});
newScrambleRound();

const reactionBtn = document.getElementById("reaction-btn");
const reactionStatus = document.getElementById("reaction-status");
const reactionBest = document.getElementById("reaction-best");

let reactionTimeout = null;
let reactionStartTime = null;
let waitingForGreen = false;
let bestReaction = null;

reactionBtn.addEventListener("click", () => {
  if (!waitingForGreen && reactionStartTime === null) {
    waitingForGreen = true;
    reactionStatus.textContent = "Wait for GO... don't click early!";
    reactionBtn.textContent = "Wait...";
    reactionBtn.classList.add("waiting");

    const delay = Math.floor(Math.random() * 2500) + 1200;
    reactionTimeout = setTimeout(() => {
      waitingForGreen = false;
      reactionStartTime = performance.now();
      reactionStatus.textContent = "GO! TAP NOW!";
      reactionBtn.textContent = "TAP!";
      reactionBtn.classList.remove("waiting");
      reactionBtn.classList.add("go");
    }, delay);
    return;
  }

  if (waitingForGreen) {
    clearTimeout(reactionTimeout);
    waitingForGreen = false;
    reactionStatus.textContent = "Too early! Try again.";
    reactionBtn.textContent = "Start Round";
    reactionBtn.classList.remove("waiting");
    return;
  }

  if (reactionStartTime !== null) {
    const reactionMs = Math.round(performance.now() - reactionStartTime);
    reactionStatus.textContent = `Your time: ${reactionMs} ms`;
    reactionBtn.textContent = "Start Round";
    reactionBtn.classList.remove("go");

    if (bestReaction === null || reactionMs < bestReaction) {
      bestReaction = reactionMs;
      reactionBest.textContent = `Best Time: ${bestReaction} ms 🏆`;
    }

    reactionStartTime = null;
  }
});
