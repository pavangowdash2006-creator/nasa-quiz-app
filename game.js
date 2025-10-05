const question = document.getElementById("question");
const choices = Array.from(document.getElementsByClassName("choice-text"));
const progressText = document.getElementById("progressText"); 
const scoreText = document.getElementById("score");
const progressBarFull = document.getElementById("progressBarFull");
let currentQuestion = {};
let acceptingAnswers = false;
let score = 0;
let questionCounter = 0;
let availableQuestions = [];    

let questions = [
    {
        question: "What does NASA stand for?",
        choice1: "National Aeronautics and Space Administration",
        choice2: "National Aeronautics and Space Agency",
        choice3: "National Aerospace and Space Administration",
        choice4: "National Aeronautics and Space Alliance",
        answer: 1
    },          
    {
        question: "When was NASA established?",
        choice1: "1958",    
        choice2: "1961",
        choice3: "1945",
        choice4: "1972",
        answer: 1
    },      
    {
        question: "Who was the first person to walk on the moon?",
        choice1: "Yuri Gagarin",
        choice2: "Neil Armstrong",
        choice3: "Buzz Aldrin",
        choice4: "Michael Collins",
        answer: 2
    },  
    {
        question: "What was the name of the first artificial satellite launched into space?",
        choice1: "Apollo 11",
        choice2: "Sputnik 1",
        choice3: "Explorer 1",
        choice4: "Vostok 1",
        answer: 2
    },  
    {
        question: "What is the name of NASA's most famous space telescope?",
        choice1: "Chandra X-ray Observatory",
        choice2: "Hubble Space Telescope",
        choice3: "James Webb Space Telescope",
        choice4: "Kepler Space Telescope",
        answer: 2
    },
    {
        question: "What is the name of NASA's Mars rover that landed in 2021?",
        choice1: "Curiosity",
        choice2: "Perseverance",
        choice3: "Opportunity",
        choice4: "Spirit",
        answer: 2
    },  
    {
        question: "What is the name of NASA's program to return humans to the Moon by 2024?",
        choice1: "Artemis",
        choice2: "Apollo",
        choice3: "Gemini",
        choice4: "Orion",
        answer: 1
    },
    {
        question: "What is the name of NASA's current space station?",
        choice1: "Mir",
        choice2: "International Space Station",
        choice3: "Skylab",
        choice4: "Tiangong",
        answer: 2
    },  
    {
        question: "What is the name of NASA's program to study the Sun?",
        choice1: "Solar Dynamics Observatory",
        choice2: "Solar and Heliospheric Observatory",
        choice3: "Parker Solar Probe",
        choice4: "Sun Earth Connection",
        answer: 1
    },
    {
        question: "What is the name of NASA's program to study the outer planets?",
        choice1: "Voyager",
        choice2: "Pioneer",
        choice3: "New Horizons",
        choice4: "Juno",
        answer: 1
    }
];

    //constants
    const CORRECT_BONUS = 10;
    const MAX_QUESTIONS = 10;

    startGame = () => {
        questionCounter = 0;
        score = 0;
        availableQuestions = [...questions];
        getNewQuestion();
    };

    getNewQuestion = () => {
        if (availableQuestions.length === 0 || questionCounter >= MAX_QUESTIONS) {
            localStorage.setItem("mostRecentScore", score);
            //go to the end page
            return window.location.assign("/end.html");
        }
        questionCounter++;
        progressText.innerText = `Question ${questionCounter}/${MAX_QUESTIONS}`;
        //Update the progress bar
        progressBarFull.style.width = `${(questionCounter / MAX_QUESTIONS) * 100}%`;

        const questionIndex = Math.floor(Math.random() * availableQuestions.length);
        currentQuestion = availableQuestions[questionIndex];
        question.innerText = currentQuestion.question;

        choices.forEach(choice => {
            const number = choice.dataset["number"];
            choice.innerText = currentQuestion["choice" + number];
        });
    
    availableQuestions.splice(questionIndex, 1);
    acceptingAnswers = true;  
    };

choices.forEach(choice => {
    choice.addEventListener("click", e => {
        if (!acceptingAnswers) return;
        acceptingAnswers = false;
        const selectedChoice = e.target;
        const selectedAnswer = selectedChoice.dataset["number"];

        const classToApply =
         selectedAnswer == currentQuestion.answer ? 'correct' : 'incorrect';

        if (classToApply === 'correct') {
            incrementScore(CORRECT_BONUS);
        }
        

        selectedChoice.parentElement.classList.add(classToApply);

        setTimeout(() => {
            selectedChoice.parentElement.classList.remove(classToApply);
            getNewQuestion();
        }, 1000);
    });
});

incrementScore = num => {
    score += num;
    scoreText.innerText = score;
};

startGame();