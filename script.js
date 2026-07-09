let questions = [
    {
        question: "What is the capital of Pakistan?",
        answer: [
            { text: "Karachi", correct: false },
            { text: "Lahore", correct: false },
            { text: "Islamabad", correct: true },
            { text: "Peshawar", correct: false }
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: [
            { text: "Venus", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Saturn", correct: false }
        ]
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        answer: [
            { text: "William Shakespeare", correct: true },
            { text: "Charles Dickens", correct: false },
            { text: "Mark Twain", correct: false },
            { text: "Leo Tolstoy", correct: false }
        ]
    },
    {
        question: "Which is the largest ocean in the world?",
        answer: [
            { text: "Atlantic Ocean", correct: false },
            { text: "Indian Ocean", correct: false },
            { text: "Pacific Ocean", correct: true },
            { text: "Arctic Ocean", correct: false }
        ]
    },
    {
        question: "How many days are there in a leap year?",
        answer: [
            { text: "365", correct: false },
            { text: "366", correct: true },
            { text: "364", correct: false },
            { text: "367", correct: false }
        ]
    },
    {
        question: "Which gas do plants absorb from the atmosphere?",
        answer: [
            { text: "Oxygen", correct: false },
            { text: "Nitrogen", correct: false },
            { text: "Carbon Dioxide", correct: true },
            { text: "Hydrogen", correct: false }
        ]
    },
    {
        question: "Which is the tallest mountain in the world?",
        answer: [
            { text: "K2", correct: false },
            { text: "Mount Everest", correct: true },
            { text: "Nanga Parbat", correct: false },
            { text: "Kangchenjunga", correct: false }
        ]
    },
    {
        question: "Who invented the light bulb?",
        answer: [
            { text: "Nikola Tesla", correct: false },
            { text: "Thomas Edison", correct: true },
            { text: "Albert Einstein", correct: false },
            { text: "Isaac Newton", correct: false }
        ]
    },
    {
        question: "Which is the smallest continent?",
        answer: [
            { text: "Europe", correct: false },
            { text: "Australia", correct: true },
            { text: "Antarctica", correct: false },
            { text: "South America", correct: false }
        ]
    },
    {
        question: "Which is the fastest land animal?",
        answer: [
            { text: "Lion", correct: false },
            { text: "Tiger", correct: false },
            { text: "Cheetah", correct: true },
            { text: "Leopard", correct: false }
        ]
    }
];



//modules
let startModule = document.querySelector(".start-module")
let questionsModule = document.querySelector(".questions-module")
let scoreModule = document.querySelector(".score-module")

//buttons
let startBtn = document.querySelector(".start-btn")
let nextBtn = document.querySelector(".next-btn")
let playAgainBtn = document.querySelector(".play-again-btn")

//others
let optionsContainer = document.querySelector(".options")
let questionInp = document.querySelector(".no-of-questions")
let progressQuestion = document.querySelector(".progress")
let progressBar = document.querySelector(".progress-fill")
let progressPercentage = document.querySelector(".progress-pct")

//score
let currentScoreElement = document.querySelector(".current-score")
let correctScore = document.querySelector(".correct-score")
let incorrectScore = document.querySelector(".incorrect-score")

//variables
let correctQuestions = 0;
let incorrectQuestions = 0;
let currentScore = 0;
let index = 0;
let noOfQuestions = 0;
let interval;
let progress;



//start Quiz function
let startQuiz = () => {

    if (questionInp.value.trim() === "") { return alert("You cannot leave the input empty please enter the number of questions") }
    if (questionInp.value > questions.length) {
        alert(`Please select number of questions between  (1 - ${questions.length})`)
        return questionInp.value = ""
    }
    if (questionInp.value < 1) {
        alert(`Please select number of questions between  (1 - ${questions.length})`)
        return questionInp.value = ""
    }
    noOfQuestions = Number(questionInp.value)


    startModule.classList.add("hidden")
    questionsModule.classList.remove("hidden")
    questionInp.value = ""
    loadQuestions()
    timer()
}
//load questions function
let loadQuestions = () => {
    let data = questions[index]
    document.querySelector(".question-text").textContent = `${index + 1}. ${data.question}`

    data.answer.forEach((option) => {

        const label = document.createElement("label");
        label.className = "option";

        const span = document.createElement("span");
        span.textContent = option.text;

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "quiz-option";
        input.className = "radio-input";

        label.appendChild(span);
        label.appendChild(input);
        optionsContainer.appendChild(label)

        input.addEventListener("click", function () {
            optionsContainer.classList.add("disabled")
            if (option.correct) {
                correctQuestions++
                currentScore = correctQuestions
            } else {
                incorrectQuestions++
            }
        })
    })
    progressQuestion.textContent = `Question ${index+1}/${noOfQuestions}`
     updateProgress()
    
}

//next question function
let nextQuestion = () => {
    optionsContainer.innerHTML = ""
    optionsContainer.classList.remove("disabled")
    index++
    quizScore()

    if (index < noOfQuestions) {
        loadQuestions()
       
        timer()
    }
}

let quizScore = () => {
    if (index === noOfQuestions) {
        clearInterval(interval)
        questionsModule.classList.add("hidden")
        scoreModule.classList.remove("hidden")
        correctScore.textContent = correctQuestions
        incorrectScore.textContent = incorrectQuestions
        currentScoreElement.textContent = currentScore
        storeHighScore()
    }

}

let playAgain = () => {
    optionsContainer.innerHTML = ""
    scoreModule.classList.add("hidden")
    startModule.classList.remove("hidden")
    index = 0;
    noOfQuestions = 0;
    correctQuestions = 0;
    incorrectQuestions = 0;
    progress = 0;
}

let timer = () => {
    clearInterval(interval);
    let time = 15;
    document.querySelector(".timer").textContent = `00:${time}🕐`;
    interval = setInterval(() => {
        document.querySelector(".timer").textContent = `00:${time}🕐`;
        time--;
        if (time < 0) {
            clearInterval(interval);
            document.querySelector(".timer").textContent = `00:00🕐`;
            incorrectQuestions++
            nextQuestion()
        }
    }, 1000);
};

let updateProgress = ()=>{
     progress = ((index + 1) / noOfQuestions) * 100;
    progressBar.style.width = `${progress}%`;
    progressPercentage.textContent = `${Math.round(progress)}%`;
}

//check local Storage
let highestScore = localStorage.getItem("highestScore") || 0;
document.querySelector(".highest-score").textContent = `🏆Highest Score: ${highestScore}`;
document.querySelector(".high-score").textContent = `🏆Highest Score: ${highestScore}`;

let storeHighScore = () => {
    if (currentScore > highestScore) {
        highestScore = currentScore;
        localStorage.setItem("highestScore", highestScore);
        document.querySelector(".highest-score").textContent = `🏆Highest Score: ${highestScore}`;
        document.querySelector(".high-score").textContent = `🏆Highest Score: ${highestScore}`;
    }
}


//eventslistener
startBtn.addEventListener("click", startQuiz)
nextBtn.addEventListener("click", nextQuestion)
playAgainBtn.addEventListener("click", playAgain)
