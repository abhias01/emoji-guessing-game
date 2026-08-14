const emojiDetails = [
  // Smileys & Emotions
  { description: "Smiling face with sunglasses", emoji: "😎" },
  { description: "Grinning face", emoji: "😀" },
  { description: "Grinning face with big eyes", emoji: "😃" },
  { description: "Grinning face with sweat", emoji: "😅" },
  { description: "Rolling on the floor laughing", emoji: "🤣" },
  { description: "Face with tears of joy", emoji: "😂" },
  { description: "Thinking face", emoji: "🤔" },
  { description: "Winking face", emoji: "😉" },
  { description: "Face savoring food", emoji: "😋" },
  { description: "Smiling face with heart eyes", emoji: "😍" },
  { description: "Crying face", emoji: "😢" },
  { description: "Loudly crying face", emoji: "😭" },
  { description: "Angry face", emoji: "😠" },
  { description: "Sleeping face", emoji: "😴" },
  { description: "Face blowing a kiss", emoji: "😘" },
  { description: "Kissing face", emoji: "😗" },
  { description: "Nerd face", emoji: "🤓" },
  { description: "Confused face", emoji: "😕" },
  { description: "Astonished face", emoji: "😲" },
  { description: "Dizzy face", emoji: "😵" },
  
  // Hand Gestures
  { description: "Thumbs up", emoji: "👍" },
  { description: "Thumbs down", emoji: "👎" },
  { description: "Folded hands", emoji: "🙏" },
  { description: "Clapping hands", emoji: "👏" },
  { description: "Open hands", emoji: "🤲" },
  { description: "Raising hand", emoji: "✋" },
  { description: "Waving hand", emoji: "👋" },
  { description: "Writing hand", emoji: "✍️" },
  { description: "Fist bump", emoji: "👊" },
  { description: "Victory hand", emoji: "✌️" },
  
  // Celebrations & Events
  { description: "Party popper", emoji: "🎉" },
  { description: "Confetti ball", emoji: "🎊" },
  { description: "Birthday cake", emoji: "🎂" },
  { description: "Balloon", emoji: "🎈" },
  { description: "Christmas tree", emoji: "🎄" },
  { description: "Fireworks", emoji: "🎆" },
  { description: "Sparkler", emoji: "🎇" },
  { description: "Ribbon", emoji: "🎀" },
  { description: "Gift", emoji: "🎁" },
  
  // Love & Hearts
  { description: "Red heart", emoji: "❤️" },
  { description: "Broken heart", emoji: "💔" },
  { description: "Yellow heart", emoji: "💛" },
  { description: "Blue heart", emoji: "💙" },
  { description: "Green heart", emoji: "💚" },
  { description: "Purple heart", emoji: "💜" },
  { description: "Two hearts", emoji: "💕" },
  { description: "Cupid arrow", emoji: "💘" },
  
  // Animals
  { description: "Dog", emoji: "🐶" },
  { description: "Cat", emoji: "🐱" },
  { description: "Tiger", emoji: "🐯" },
  { description: "Panda", emoji: "🐼" },
  { description: "Koala", emoji: "🐨" },
  { description: "Lion", emoji: "🦁" },
  { description: "Monkey", emoji: "🐵" },
  { description: "Chicken", emoji: "🐔" },
  { description: "Penguin", emoji: "🐧" },
  { description: "Frog", emoji: "🐸" },
  { description: "Pig", emoji: "🐷" },
  { description: "Unicorn", emoji: "🦄" },
  { description: "Dragon", emoji: "🐉" },
  { description: "Butterfly", emoji: "🦋" },
  { description: "Honeybee", emoji: "🐝" },
  { description: "Snail", emoji: "🐌" },
  
  // Food & Drink
  { description: "Apple", emoji: "🍎" },
  { description: "Banana", emoji: "🍌" },
  { description: "Orange", emoji: "🍊" },
  { description: "Watermelon", emoji: "🍉" },
  { description: "Strawberry", emoji: "🍓" },
  { description: "Pizza", emoji: "🍕" },
  { description: "Hamburger", emoji: "🍔" },
  { description: "Spaghetti", emoji: "🍝" },
  { description: "Sushi", emoji: "🍣" },
  { description: "Doughnut", emoji: "🍩" },
  { description: "Chocolate bar", emoji: "🍫" },
  { description: "Lollipop", emoji: "🍭" },
  { description: "Coffee", emoji: "☕" },
  { description: "Cocktail", emoji: "🍹" },
  { description: "Beer", emoji: "🍺" },
  { description: "Wine", emoji: "🍷" },
  
  // Nature & Weather
  { description: "Fire", emoji: "🔥" },
  { description: "Water droplet", emoji: "💧" },
  { description: "Snowflake", emoji: "❄️" },
  { description: "Sun", emoji: "☀️" },
  { description: "Moon", emoji: "🌙" },
  { description: "Star", emoji: "⭐" },
  { description: "Rainbow", emoji: "🌈" },
  { description: "Cloud", emoji: "☁️" },
  { description: "Tree", emoji: "🌳" },
  { description: "Flower", emoji: "🌸" },
  { description: "Rose", emoji: "🌹" },
  
  // Sports & Activities
  { description: "Soccer ball", emoji: "⚽" },
  { description: "Basketball", emoji: "🏀" },
  { description: "Baseball", emoji: "⚾" },
  { description: "Tennis", emoji: "🎾" },
  { description: "Skateboard", emoji: "🛹" },
  { description: "Surfboard", emoji: "🏄" },
  { description: "Bicycle", emoji: "🚴" },
  { description: "Weight lifting", emoji: "🏋️" },
  { description: "Running", emoji: "🏃" },
  { description: "Dancing", emoji: "💃" },
  { description: "Video game", emoji: "🎮" },
  { description: "Dice", emoji: "🎲" },
  { description: "Guitar", emoji: "🎸" },
  { description: "Trumpet", emoji: "🎺" },
  { description: "Microphone", emoji: "🎤" },
  
  // Travel & Places
  { description: "Car", emoji: "🚗" },
  { description: "Truck", emoji: "🚚" },
  { description: "Airplane", emoji: "✈️" },
  { description: "Rocket", emoji: "🚀" },
  { description: "Train", emoji: "🚂" },
  { description: "Ship", emoji: "🚢" },
  { description: "House", emoji: "🏠" },
  { description: "School", emoji: "🏫" },
  { description: "Hospital", emoji: "🏥" },
  { description: "Restaurant", emoji: "🍽️" },
  { description: "Castle", emoji: "🏰" },
  { description: "Statue of Liberty", emoji: "🗽" },
  { description: "Eiffel Tower", emoji: "🗼" },
  { description: "Big Ben", emoji: "🎡" },
  
  // Objects
  { description: "Bulb", emoji: "💡" },
  { description: "Clock", emoji: "🕐" },
  { description: "Watch", emoji: "⌚" },
  { description: "Telephone", emoji: "☎️" },
  { description: "Book", emoji: "📖" },
  { description: "Pencil", emoji: "✏️" },
  { description: "Telescope", emoji: "🔭" },
  { description: "Microscope", emoji: "🔬" },
  { description: "Bomb", emoji: "💣" },
  { description: "Key", emoji: "🔑" },
  { description: "Lock", emoji: "🔒" },
  { description: "Hammer", emoji: "🔨" },
  { description: "Syringe", emoji: "💉" },
  { description: "Pill", emoji: "💊" },
  { description: "Money bag", emoji: "💰" },
  { description: "Diamond", emoji: "💎" },
  { description: "Trophy", emoji: "🏆" },
  { description: "Medal", emoji: "🏅" },
];

// Game State
let gameState = {
  currentEmojiIndex: 0,
  score: 0,
  streak: 0,
  maxStreak: 0,
  totalAttempts: 0,
  correctAttempts: 0,
  startTime: null,
  gameEmojis: [],
  currentDifficulty: null,
  hintUsed: false,
  gameActive: false,
  guessTimer: null,
  guessStartTime: null,
  guessTimeLimit: 30, // 30 seconds per guess
};

// DOM Elements
const setupScreen = document.getElementById("setup-screen");
const gameScreen = document.getElementById("game-screen");
const gameOverScreen = document.getElementById("game-over-screen");
const guessInput = document.getElementById("guess-input");
const emojiDisplay = document.getElementById("emoji-display");
const resultMessage = document.getElementById("result-message");
const scoreElement = document.getElementById("score");
const streakElement = document.getElementById("streak");
const timerElement = document.getElementById("timer");
const progressFill = document.getElementById("progress");
const hintDisplay = document.getElementById("hint-display");
const hintButton = document.getElementById("hint-button");
const skipButton = document.getElementById("skip-button");
const restartButton = document.getElementById("restart-button");
const playAgainButton = document.getElementById("play-again-button");

// Difficulty Levels
const difficultyConfig = {
  easy: {
    count: 15,
    name: "Easy",
    colors: "#10b981"
  },
  medium: {
    count: 30,
    name: "Medium",
    colors: "#f59e0b"
  },
  hard: {
    count: emojiDetails.length,
    name: "Hard",
    colors: "#ef4444"
  }
};

// Hints for emojis
const hints = {
  "Smiling face with sunglasses": "Cool and confident",
  "Thumbs up": "A gesture of approval",
  "Heart eyes": "Expressing love or admiration",
  "Crying face": "Sad or emotional",
  "Party popper": "Celebration time!",
  "Grinning face": "A big happy smile",
  "Winking face": "Playful or joking",
  "Thinking face": "Deep in thought",
  "Victory hand": "Peace sign or victory",
  "Folded hands": "Prayer or gratitude",
  "Dog": "Man's best friend",
  "Cat": "A feline animal",
  "Pizza": "Popular Italian food",
  "Heart": "Symbol of love",
  "Fire": "Hot and intense",
  "Rocket": "Space travel vehicle"
};

// Initialize game
function initializeGame(difficulty) {
  gameState.currentDifficulty = difficulty;
  gameState.score = 0;
  gameState.streak = 0;
  gameState.maxStreak = 0;
  gameState.totalAttempts = 0;
  gameState.correctAttempts = 0;
  gameState.currentEmojiIndex = 0;
  gameState.startTime = Date.now();
  gameState.gameActive = true;
  gameState.hintUsed = false;

  // Select emojis based on difficulty
  const count = difficultyConfig[difficulty].count;
  gameState.gameEmojis = emojiDetails.sort(() => Math.random() - 0.5).slice(0, count);

  // Show game screen
  setupScreen.classList.remove("active");
  gameScreen.classList.add("active");

  displayEmoji();
  updateDisplay();
  guessInput.focus();
  startTimer();
}

function displayEmoji() {
  if (gameState.currentEmojiIndex >= gameState.gameEmojis.length) {
    endGame();
    return;
  }

  const currentEmoji = gameState.gameEmojis[gameState.currentEmojiIndex];
  emojiDisplay.textContent = currentEmoji.emoji;
  resultMessage.textContent = "";
  resultMessage.className = "result-message";
  hintDisplay.textContent = "";
  hintDisplay.classList.remove("active");
  guessInput.value = "";
  gameState.hintUsed = false;
  hintButton.textContent = "💡 Hint";
  
  // Reset and start timer for this guess
  clearGuessTimer();
  startGuessTimer();

  updateDisplay();
}

function updateDisplay() {
  scoreElement.textContent = gameState.score;
  streakElement.textContent = gameState.streak;

  const progress = (gameState.currentEmojiIndex / gameState.gameEmojis.length) * 100;
  progressFill.style.width = progress + "%";
}

function updateSubmitButton() {
  const submitButton = document.getElementById("submit-button");
  if (submitButton) {
    if (guessInput.value.trim().length > 0) {
      submitButton.disabled = false;
      submitButton.style.opacity = "1";
      submitButton.style.cursor = "pointer";
    } else {
      submitButton.disabled = true;
      submitButton.style.opacity = "0.6";
      submitButton.style.cursor = "not-allowed";
    }
  }
}

function checkGuess() {
  if (!gameState.gameActive || !guessInput.value.trim()) {
    if (!guessInput.value.trim()) {
      // Show validation message
      resultMessage.textContent = "⚠️ Please enter your guess!";
      resultMessage.className = "result-message wrong";
      guessInput.focus();
      guessInput.style.borderColor = "#ef4444";
      
      setTimeout(() => {
        guessInput.style.borderColor = "";
        resultMessage.textContent = "";
      }, 2000);
    }
    return;
  }

  clearGuessTimer();
  const guess = guessInput.value.trim().toLowerCase();
  const currentEmoji = gameState.gameEmojis[gameState.currentEmojiIndex];
  const correctAnswer = currentEmoji.description.trim().toLowerCase();

  gameState.totalAttempts++;
  let isCorrect = false;

  // Check for exact match or close match
  if (guess === correctAnswer) {
    isCorrect = true;
    gameState.score++;
    gameState.streak++;
    gameState.correctAttempts++;

    if (gameState.streak > gameState.maxStreak) {
      gameState.maxStreak = gameState.streak;
    }

    resultMessage.textContent = "✅ Correct!";
    resultMessage.className = "result-message correct";
  } else {
    resultMessage.textContent = `❌ Wrong! Answer: ${currentEmoji.description}`;
    resultMessage.className = "result-message wrong";
    gameState.streak = 0;
  }

  updateDisplay();
  guessInput.value = "";
  updateSubmitButton();

  setTimeout(() => {
    gameState.currentEmojiIndex++;
    displayEmoji();
  }, 1500);
}

function getHint() {
  const currentEmoji = gameState.gameEmojis[gameState.currentEmojiIndex];
  const description = currentEmoji.description;

  if (gameState.hintUsed) {
    hintDisplay.textContent = "💡 Hint already used for this emoji!";
    hintDisplay.classList.add("active");
    return;
  }

  gameState.hintUsed = true;

  // Generate a hint
  let hint = hints[description] || `First letter: ${description.charAt(0).toUpperCase()}`;

  hintDisplay.textContent = `💡 ${hint}`;
  hintDisplay.classList.add("active");
  hintButton.textContent = "✓ Hint Used";
  hintButton.disabled = true;
}

function skipEmoji() {
  clearGuessTimer();
  resultMessage.textContent = "⏭️ Skipped!";
  resultMessage.className = "result-message";
  gameState.streak = 0;

  setTimeout(() => {
    gameState.currentEmojiIndex++;
    displayEmoji();
  }, 1000);
}

function startGuessTimer() {
  if (!gameState.gameActive) return;

  gameState.guessStartTime = Date.now();
  gameState.guessTimer = setInterval(() => {
    if (!gameState.gameActive) return;

    const elapsed = Math.floor((Date.now() - gameState.guessStartTime) / 1000);
    const remaining = gameState.guessTimeLimit - elapsed;

    if (remaining <= 0) {
      clearGuessTimer();
      timerElement.textContent = "0s";
      timerElement.classList.add("timer-expired");
      autoSkipEmoji();
      return;
    }

    timerElement.textContent = `${remaining}s`;
    timerElement.classList.remove("timer-expired");
    
    // Add warning color when time is running out (10 seconds or less)
    if (remaining <= 10) {
      timerElement.classList.add("timer-warning");
    } else {
      timerElement.classList.remove("timer-warning");
    }
  }, 100);
}

function clearGuessTimer() {
  if (gameState.guessTimer) {
    clearInterval(gameState.guessTimer);
    gameState.guessTimer = null;
  }
  gameState.guessStartTime = null;
}

function autoSkipEmoji() {
  if (!gameState.gameActive) return;
  
  resultMessage.textContent = "⏱️ Time's up! Skipped!";
  resultMessage.className = "result-message warning";
  gameState.streak = 0;

  setTimeout(() => {
    gameState.currentEmojiIndex++;
    displayEmoji();
  }, 1200);
}

function endGame() {
  gameState.gameActive = false;
  clearGuessTimer();
  gameScreen.classList.remove("active");
  gameOverScreen.classList.add("active");

  const totalTime = Math.floor((Date.now() - gameState.startTime) / 1000);
  const accuracy = gameState.totalAttempts > 0
    ? Math.round((gameState.correctAttempts / gameState.totalAttempts) * 100)
    : 0;

  document.getElementById("final-score").textContent = gameState.score;
  document.getElementById("final-streak").textContent = gameState.maxStreak;
  document.getElementById("final-time").textContent = `${totalTime}s`;
  document.getElementById("final-accuracy").textContent = `${accuracy}%`;
}

// Event Listeners
document.querySelectorAll(".difficulty-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const difficulty = e.target.dataset.level;
    initializeGame(difficulty);
  });
});

guessInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    checkGuess();
  }
});

// Real-time validation on input
guessInput.addEventListener("input", () => {
  updateSubmitButton();
});

guessInput.addEventListener("focus", () => {
  guessInput.style.borderColor = "";
});

const submitButton = document.getElementById("submit-button");
if (submitButton) {
  submitButton.addEventListener("click", function(e) {
    e.preventDefault();
    checkGuess();
  });
  
  // Disable button initially
  submitButton.disabled = true;
  submitButton.style.opacity = "0.6";
  submitButton.style.cursor = "not-allowed";
}

hintButton.addEventListener("click", getHint);
skipButton.addEventListener("click", skipEmoji);

restartButton.addEventListener("click", () => {
  clearGuessTimer();
  gameOverScreen.classList.remove("active");
  gameScreen.classList.remove("active");
  setupScreen.classList.add("active");
  guessInput.value = "";
});

playAgainButton.addEventListener("click", () => {
  clearGuessTimer();
  gameOverScreen.classList.remove("active");
  setupScreen.classList.add("active");
  guessInput.value = "";
});

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  setupScreen.classList.add("active");
  guessInput.focus();
});
