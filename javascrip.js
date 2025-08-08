const quizData = [
    {
        question: "1️⃣ Qual é a senha mais segura?",
        answers: {
            a: "123456",
            b: "Senha123",
            c: "Xy@9!bT7"
        },
        correct: "c"
    },
    {
        question: "2️⃣ O que é phishing?",
        answers: {
            a: "Um ataque para roubar dados pessoais",
            b: "Um tipo de antivírus",
            c: "Um método de criptografia"
        },
        correct: "a"
    },
    {
        question: "3️⃣ Qual dessas práticas é mais segura?",
        answers: {
            a: "Usar Wi-Fi público para acessar o banco",
            b: "Ativar autenticação de dois fatores",
            c: "Anotar senhas em um papel"
        },
        correct: "b"
    },
    {
        question: "4️⃣ Qual extensão indica um site seguro?",
        answers: {
            a: "http://",
            b: "https://",
            c: "www."
        },
        correct: "b"
    },
    {
        question: "5️⃣ O que é um firewall?",
        answers: {
            a: "Um antivírus",
            b: "Um sistema que filtra tráfego de rede",
            c: "Um backup automático"
        },
        correct: "b"
    }
];

function buildQuiz() {
    const quizContainer = document.getElementById("quiz");
    const output = [];

    quizData.forEach((q, index) => {
        const answers = [];
        for (let letter in q.answers) {
            answers.push(
                `<label>
                    <input type="radio" name="question${index}" value="${letter}">
                    ${letter}: ${q.answers[letter]}
                </label><br>`
            );
        }
        output.push(
            `<div class="question"> 
                <h3>${q.question}</h3>
                ${answers.join("")}
            </div>`
        );
    });

    quizContainer.innerHTML = output.join("");
}

function showResults() {
    const answerContainers = document.querySelectorAll(".question");
    let score = 0;

    quizData.forEach((q, index) => {
        const selected = document.querySelector(`input[name=question${index}]:checked`);
        if (selected && selected.value === q.correct) {
            score++;
            answerContainers[index].style.color = "#58ff6e"; // verde
        } else {
            answerContainers[index].style.color = "#ff5858"; // vermelho
        }
    });

    const resultsContainer = document.getElementById("results");
    if (score === quizData.length) {
        resultsContainer.innerHTML = `🎉 Parabéns! Você acertou todas as ${score} questões!`;
    } else if (score >= 3) {
        resultsContainer.innerHTML = `👍 Bom trabalho! Você acertou ${score} de ${quizData.length}.`;
    } else {
        resultsContainer.innerHTML = `⚠ Atenção! Você acertou apenas ${score} de ${quizData.length}. Reforce seus conhecimentos.`;
    }
}

document.getElementById("submit").addEventListener("click", showResults);

buildQuiz();
