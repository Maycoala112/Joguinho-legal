const questions = [
  { q: "Minha cor favorita?", a: "VERMELHO" },
  { q: "O ser humaninha mais grudenta e brincalhona da casa", a: "CAROLA" },
  { q: "A melhor amiga que você poderia ter", a: "MILLENA" },
  { q: "Ela é brincalhona mas ao mesmo tempo é protetora", a: "PA" },
  { q: "Branco, rosa e fofa, o que te lembra?", a: "HELLOKITTY" },
  { q: "Essa pessoa merece todo seu amor, carinho, atenção, beijinhos e tudo de bom", a: "MARCOS" },
  { q: "É a pessoa que tem todo o meu amor e sempre será uma neném pra mim", a: "RAFAELA" }
];

let currentQuestion = 0;
let word = "";
let guessed = [];
const questionEl = document.getElementById("question");
const wordEl = document.getElementById("word");
const keyboardEl = document.getElementById("keyboard");
const messageEl = document.getElementById("message");

function startGame() {
  guessed = [];
  messageEl.textContent = "";
  const q = questions[currentQuestion];
  word = q.a;
  questionEl.textContent = q.q;
  displayWord();
  generateKeyboard();
}

function displayWord() {
  wordEl.textContent = word
    .split("")
    .map(letter => (guessed.includes(letter) ? letter : "_"))
    .join(" ");
}

function generateKeyboard() {
  keyboardEl.innerHTML = "";
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  alphabet.forEach(letter => {
    const btn = document.createElement("button");
    btn.textContent = letter;
    btn.onclick = () => guess(letter, btn);
    keyboardEl.appendChild(btn);
  });
}

function guess(letter, btn) {
  btn.disabled = true;
  if (word.includes(letter)) {
    guessed.push(letter);
    displayWord();
    checkWin();
  } else {
    messageEl.textContent = "Letra errada!";
  }
}

function checkWin() {
  if (word.split("").every(letter => guessed.includes(letter))) {
    messageEl.textContent = "Parabéns! ❤️";
    setTimeout(() => nextQuestion(), 1500);
  }
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    startGame();
  } else {
    questionEl.textContent = "Fim do jogo 🎉";
    wordEl.textContent = "";
    keyboardEl.innerHTML = "";
    messageEl.textContent = "Você é linda! ❤️";
  }
}

// Criar corações pixelados subindo
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("pixel-heart");

  for (let i = 0; i < 16; i++) {
    const pixel = document.createElement("div");
    heart.appendChild(pixel);
  }

  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.animationDuration = 4 + Math.random() * 4 + "s";

  document.getElementById("heart-container").appendChild(heart);

  setTimeout(() => heart.remove(), 7000);
}

setInterval(createHeart, 600);

startGame();