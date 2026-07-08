// =============================
// QUIZ APP - script.js
// =============================

// Questions
const questions = [
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["var", "loop", "int", "define"],
        answer: 0
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Google", "Microsoft", "Netscape", "Apple"],
        answer: 2
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "##", "<!-- -->", "**"],
        answer: 0
    },
    {
        question: "Which method prints output in the console?",
        options: ["print()", "console.log()", "echo()", "document.write()"],
        answer: 1
    },
    {
        question: "Which HTML tag is used for JavaScript?",
        options: ["<style>", "<javascript>", "<script>", "<js>"],
        answer: 2
    },
    {
        question: "Which operator checks both value and datatype?",
        options: ["==", "=", "===", "!="],
        answer: 2
    },
    {
        question: "DOM stands for?",
        options: [
            "Document Object Model",
            "Data Object Model",
            "Desktop Object Model",
            "Document Order Method"
        ],
        answer: 0
    },
    {
        question: "Which function converts JSON into JavaScript object?",
        options: [
            "JSON.parse()",
            "JSON.stringify()",
            "JSON.convert()",
            "JSON.object()"
        ],
        answer: 0
    },
    {
        question: "Array index starts from?",
        options: ["1", "0", "-1", "2"],
        answer: 1
    },
    {
        question: "Which keyword creates a constant?",
        options: ["let", "const", "var", "constant"],
        answer: 1
    }
];

// Shuffle Questions
questions.sort(() => Math.random() - 0.5);

// DOM Elements
const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const reviewScreen = document.getElementById("reviewScreen");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const restartBtn = document.getElementById("restartBtn");
const username = document.getElementById("username");
const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options");
const timer = document.getElementById("timer");
const progressBar = document.getElementById("progressBar");
const questionCount = document.getElementById("questionCount");

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let interval;
let selectedAnswers = [];

startBtn.onclick = () => {
    if(username.value.trim() == "") {
        alert("Please Enter Your Name");
        return;
    }
    startScreen.classList.add("hide");
    quizScreen.classList.remove("hide");
    loadQuestion();
};

function loadQuestion() {
    clearInterval(interval);
    timeLeft = 15;
    timer.innerHTML = "⏳ " + timeLeft;
    interval = setInterval(updateTimer, 1000);

    questionCount.innerHTML = `Question ${currentQuestion + 1} / ${questions.length}`;
    progressBar.style.width = ((currentQuestion) / questions.length) * 100 + "%";
    questionElement.innerHTML = questions[currentQuestion].question;
    optionsContainer.innerHTML = "";

    questions[currentQuestion].options.forEach((option, index) => {
        let btn = document.createElement("button");
        btn.className = "option";
        btn.innerHTML = option;
        btn.onclick = () => selectAnswer(index, btn);
        optionsContainer.appendChild(btn);
    });
}

function selectAnswer(index, button) {
    let correct = questions[currentQuestion].answer;
    selectedAnswers[currentQuestion] = index;
    let allButtons = document.querySelectorAll(".option");

    allButtons.forEach(btn => {
        btn.disabled = true;
    });

    if(index === correct) {
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");
        allButtons[correct].classList.add("correct");
    }
}

nextBtn.onclick = () => {
    if(currentQuestion < questions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        finishQuiz();
    }
};

prevBtn.onclick = () => {
    if(currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
};

function updateTimer() {
    timeLeft--;
    timer.innerHTML = "⏳ " + timeLeft;

    if(timeLeft <= 0) {
        clearInterval(interval);
        currentQuestion++;

        if(currentQuestion < questions.length) {
            loadQuestion();
        } else {
            finishQuiz();
        }
    }
}

function finishQuiz() {
    clearInterval(interval);
    quizScreen.classList.add("hide");
    resultScreen.classList.remove("hide");
    progressBar.style.width = "100%";

    let percentage = (score / questions.length) * 100;

    document.getElementById("score").innerHTML = score + " / " + questions.length;
    document.getElementById("percentage").innerHTML = percentage.toFixed(0) + "%";

    // Rank & Emoji
    let rank = "";
    let emoji = "";

    if (percentage >= 90) {
        rank = "🏆 Expert";
        emoji = "😎";
    } else if (percentage >= 75) {
        rank = "🥇 Advanced";
        emoji = "😊";
    } else if (percentage >= 60) {
        rank = "🥈 Intermediate";
        emoji = "🙂";
    } else {
        rank = "🥉 Beginner";
        emoji = "😔";
    }

    document.getElementById("rank").innerHTML = rank;
    document.getElementById("emoji").innerHTML = emoji;

    // Welcome Text
    document.getElementById("welcomeText").innerHTML = `Congratulations <b>${username.value}</b>!`;

    // High Score
    let highScore = localStorage.getItem("highScore") || 0;

    if (score > highScore) {
        highScore = score;
        localStorage.setItem("highScore", score);
    }

    document.getElementById("highScore").innerHTML = highScore;
    document.getElementById("finalHighScore").innerHTML = highScore;

    // Confetti Animation
    if (percentage >= 80) {
        confetti({
            particleCount: 250,
            spread: 180,
            origin: { y: 0.6 }
        });
    }
}

// =========================
// Restart Quiz
// =========================
restartBtn.onclick = () => {
    currentQuestion = 0;
    score = 0;
    timeLeft = 15;
    selectedAnswers = [];

    questions.sort(() => Math.random() - 0.5);

    resultScreen.classList.add("hide");
    startScreen.classList.remove("hide");
    username.value = "";
};

// =========================
// Review Answers
// =========================
const reviewBtn = document.getElementById("reviewBtn");
const backBtn = document.getElementById("backBtn");
const reviewContainer = document.getElementById("reviewContainer");

reviewBtn.onclick = () => {
    resultScreen.classList.add("hide");
    reviewScreen.classList.remove("hide");
    reviewContainer.innerHTML = "";

    questions.forEach((q, index) => {
        let card = document.createElement("div");
        card.className = "review-card";

        let userAnswer = selectedAnswers[index] != undefined
            ? q.options[selectedAnswers[index]]
            : "Not Attempted";

        let correctAnswer = q.options[q.answer];

        card.innerHTML = `
            <h3>Question ${index + 1}</h3>
            <p><b>${q.question}</b></p>
            <p>
                Your Answer : 
                <span class="${selectedAnswers[index] == q.answer ? "correct-text" : "wrong-text"}">
                    ${userAnswer}
                </span>
            </p>
            <p class="correct-text">
                Correct Answer : ${correctAnswer}
            </p>
            <hr>
        `;
        reviewContainer.appendChild(card);
    });
};

// =========================
// Back Button
// =========================
backBtn.onclick = () => {
    reviewScreen.classList.add("hide");
    resultScreen.classList.remove("hide");
};

// =========================
// Dark Mode
// =========================
const themeBtn = document.getElementById("themeBtn");
let theme = localStorage.getItem("theme");

if(theme == "dark") {
    document.body.classList.add("dark");
    themeBtn.innerHTML = "☀";
}

themeBtn.onclick = () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")) {
        themeBtn.innerHTML = "☀";
        localStorage.setItem("theme", "dark");
    } else {
        themeBtn.innerHTML = "🌙";
        localStorage.setItem("theme", "light");
    }
};

// =========================
// Keyboard Shortcuts
// =========================
document.addEventListener("keydown", (e) => {
    let buttons = document.querySelectorAll(".option");

    if(e.key == "1" && buttons[0]) buttons[0].click();
    if(e.key == "2" && buttons[1]) buttons[1].click();
    if(e.key == "3" && buttons[2]) buttons[2].click();
    if(e.key == "4" && buttons[3]) buttons[3].click();
});
