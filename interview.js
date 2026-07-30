// ===============================
// MockMentor AI - Interview JS
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    // -------------------------------
    // Elements
    // -------------------------------

    const textarea = document.querySelector("textarea");
    const wordCounter = document.querySelector(".word-counter");
    const timer = document.querySelector(".timer");
    const progressFill = document.querySelector(".progress-fill");

    const previousBtn = document.querySelector(".previous-btn");
    const nextBtn = document.querySelector(".next-btn");
    const submitBtn = document.querySelector(".submit-btn");

    const completionModal = document.getElementById("completionModal");

    // -------------------------------
    // Interview Data
    // -------------------------------

    const questions = [

        "Tell me about yourself.",

        "Why do you want to join our company?",

        "What are your strengths?",

        "What is your biggest weakness?",

        "Describe a challenging situation you solved.",

        "Where do you see yourself in five years?",

        "Explain one project you are proud of.",

        "How do you handle pressure?",

        "Why should we hire you?",

        "Do you have any questions for us?"

    ];

    let currentQuestion = 0;
    let answers = new Array(questions.length).fill("");

    // -------------------------------
    // Load Question
    // -------------------------------

    function loadQuestion(){

        const questionText = document.querySelector(".question-content p");

        if(questionText){

            questionText.textContent = questions[currentQuestion];

        }

        if(textarea){

            textarea.value = answers[currentQuestion];

            updateWordCounter();

        }

        updateProgress();

    }

    // -------------------------------
    // Word Counter
    // -------------------------------

    function updateWordCounter(){

        if(!textarea || !wordCounter) return;

        const words = textarea.value
            .trim()
            .split(/\s+/)
            .filter(word => word.length > 0);

        wordCounter.textContent = `${words.length} Words`;

    }

    textarea?.addEventListener("input", () => {

        answers[currentQuestion] = textarea.value;

        updateWordCounter();

    });

    // -------------------------------
    // Progress
    // -------------------------------

    function updateProgress(){

        const percentage = ((currentQuestion + 1) / questions.length) * 100;

        if(progressFill){

            progressFill.style.width = percentage + "%";

        }

        const counter = document.querySelector(".question-count");

        if(counter){

            counter.textContent = `${currentQuestion + 1} / ${questions.length}`;

        }

    }

    // -------------------------------
    // Timer (30 Minutes)
    // -------------------------------

    let totalSeconds = 30 * 60;

    function updateTimer(){

        const minutes = Math.floor(totalSeconds / 60);

        const seconds = totalSeconds % 60;

        if(timer){

            timer.textContent =
                `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;

        }

        if(totalSeconds > 0){

            totalSeconds--;

        }else{

            clearInterval(interval);

            completionModal.style.display = "flex";

        }

    }

    const interval = setInterval(updateTimer,1000);

    updateTimer();

    // -------------------------------
    // Buttons
    // -------------------------------

    previousBtn?.addEventListener("click",()=>{

        if(currentQuestion>0){

            currentQuestion--;

            loadQuestion();

        }

    });

    nextBtn?.addEventListener("click",()=>{

        if(currentQuestion<questions.length-1){

            currentQuestion++;

            loadQuestion();

        }

    });

    submitBtn?.addEventListener("click",()=>{

        completionModal.style.display="flex";

    });

    // -------------------------------
    // Initial Load
    // -------------------------------

    loadQuestion();

});