// 🔐 Protect page
if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
}


const quiz = [
    {
        question: "What is HTML?",
        options: ["Programming Language", "Markup Language", "Database", "OS"],
        answer: 1
    },
    {
        question: "Which keyword in JavaScript?",
        options: ["def", "var", "fun", "define"],
        answer: 1
    },
    {
        question: "CSS used for?",
        options: ["Logic", "Design", "Database", "Server"],
        answer: 1
    }
];

let current = 0;
let userAnswers = new Array(quiz.length).fill(null);

function loadQuestion() {
    let q = quiz[current];

    document.getElementById("question").innerText = q.question;

    for (let i = 0; i < 4; i++) {
        let btn = document.getElementById("opt" + i);
        btn.innerText = q.options[i];

        btn.classList.remove("selected");

        if (userAnswers[current] === i) {
            btn.classList.add("selected");
        }
    }

    document.getElementById("progress").innerText =
        `Question ${current + 1} of ${quiz.length}`;
}

function selectAnswer(index) {
    userAnswers[current] = index;
    loadQuestion();
}

function nextQuestion() {
    if (current < quiz.length - 1) {
        current++;
        loadQuestion();
    }
}

function prevQuestion() {
    if (current > 0) {
        current--;
        loadQuestion();
    }
}

function submitQuiz() {
    let score = 0;
    let resultHTML = "";

    quiz.forEach((q, index) => {
        let userAns = userAnswers[index];
        let correctAns = q.answer;

        let userText = userAns !== null ? q.options[userAns] : "Not Answered";
        let correctText = q.options[correctAns];

        let isCorrect = userAns === correctAns;

        if (isCorrect) score++;

        resultHTML += `
            <div class="result-block">
                <h3>${index + 1}. ${q.question}</h3>
                <p>Your Answer: <b>${userText}</b></p>
                <p>Correct Answer: <b>${correctText}</b></p>
                <p style="color:${isCorrect ? 'green' : 'red'}">
                    ${isCorrect ? "Correct ✅" : "Wrong ❌"}
                </p>
            </div>
        `;
    });

    resultHTML += `<h2>Final Score: ${score}/${quiz.length}</h2>`;

    document.querySelector(".quiz-container").innerHTML = resultHTML;
}

// Logout
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}

loadQuestion();

