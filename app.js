const questions = [
    {
        q: "ما هي اللغة التي نستخدمها لإضافة التفاعل للمواقع؟",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        answer: 2
    },
    {
        q: "ما معنى اختصار CSS؟",
        options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"],
        answer: 1
    },
    {
        q: "ما هو العنصر المستخدم لإنشاء رابط في HTML؟",
        options: ["<link>", "<a>", "<href>", "<nav>"],
        answer: 1
    },
    {
        q: "أي تقنية تستخدم لجعل الموقع متجاوباً مع الجوال بسهولة؟",
        options: ["Node.js", "Tailwind CSS", "MySQL", "PHP"],
        answer: 1
    }
];

let currentIdx = 0;
let score = 0;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const quizBody = document.getElementById('quiz-body');
const resultScreen = document.getElementById('result-screen');
const scoreEl = document.getElementById('score');

function loadQuestion() {
    const currentQuestion = questions[currentIdx];
    questionEl.innerText = `${currentIdx + 1}. ${currentQuestion.q}`;
    optionsEl.innerHTML = '';

    currentQuestion.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.className = "w-full text-right p-4 rounded-xl border-2 border-slate-100 hover:border-indigo-500 hover:bg-indigo-50 transition-all font-medium text-slate-700";
        btn.onclick = () => checkAnswer(i);
        optionsEl.appendChild(btn);
    });
}

function checkAnswer(selected) {
    if (selected === questions[currentIdx].answer) {
        score++;
    }
    
    currentIdx++;
    if (currentIdx < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizBody.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    scoreEl.innerText = `درجتك هي: ${score} من أصل ${questions.length}`;
}

loadQuestion();