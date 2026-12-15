
// =========================================
// GREEN PARK MAP GAME
// Game engine and question management
// =========================================

"use strict";

(() => {

    const POINTS_PER_ANSWER = 100;

    // =====================================
    // 1. QUESTION BANK
    // =====================================

    const directionQuestions = [
        {
            routeId: "supermarket",
            stepCount: 3
        },
        {
            routeId: "library",
            stepCount: 4,
            finalStep:
                "Walk straight and turn right."
        },
        {
            routeId: "hospital",
            stepCount: 5,
            finalStep:
                "Look at the place next to the pharmacy."
        },
        {
            routeId: "subway",
            stepCount: 6,
            finalStep:
                "Look at the place on your left."
        },
        {
            routeId: "park",
            stepCount: 4,
            finalStep:
                "Turn left and cross Park Street."
        }
    ].map(item => {

        const route = routes.find(
            route => route.id === item.routeId
        );

        const steps = route.steps.slice(
            0,
            item.stepCount
        );

        if (item.finalStep) {
            steps.push(item.finalStep);
        }

        return {
            category: "Find the Place",
            text: steps.join(" ") + " Where are you?",
            answer: item.routeId
        };

    });


    const locationQuestions = [
        {
            category: "Where is it?",
            text:
                "Which place is next to my home?",
            answer: "gym"
        },
        {
            category: "Where is it?",
            text:
                "Which place is east of the hospital?",
            answer: "pharmacy"
        },
        {
            category: "Where is it?",
            text:
                "Which place is south of my home?",
            answer: "pool"
        },
        {
            category: "Where is it?",
            text:
                "Which place is east of the café?",
            answer: "bank"
        },
        {
            category: "Where is it?",
            text:
                "Which place is next to the store?",
            answer: "police"
        }
    ];


    const questionBank = [
        ...directionQuestions,
        ...locationQuestions
    ];


    // =====================================
    // 2. DOM REFERENCES
    // =====================================

    const elements = {
        start: document.getElementById("game-start"),
        play: document.getElementById("game-play"),
        results: document.getElementById("game-results"),

        map: document.getElementById("game-map"),

        question: document.getElementById("game-question"),
        category: document.getElementById("game-category"),
        number: document.getElementById("game-question-number"),

        score: document.getElementById("game-score"),
        progress: document.getElementById("game-progress"),

        feedback: document.getElementById("game-feedback"),

        startButton: document.getElementById("start-game"),
        nextButton: document.getElementById("next-question"),
        restartButton: document.getElementById("restart-game"),

        resultHeading: document.getElementById("result-heading"),
        resultScore: document.getElementById("result-score"),
        resultMessage: document.getElementById("result-message"),
        resultCorrect: document.getElementById("result-correct"),
        resultIncorrect: document.getElementById("result-incorrect"),
        resultAccuracy: document.getElementById("result-accuracy")
    };


    // =====================================
    // 3. GAME STATE
    // =====================================

    const state = {
        questions: [],
        currentIndex: 0,
        score: 0,
        correctAnswers: 0,
        answered: false
    };


    // =====================================
    // 4. SHUFFLE QUESTIONS
    // Fisher-Yates algorithm
    // =====================================

    function shuffleQuestions(items) {

        const shuffled = [...items];

        for (
            let i = shuffled.length - 1;
            i > 0;
            i--
        ) {

            const j = Math.floor(
                Math.random() * (i + 1)
            );

            [shuffled[i], shuffled[j]] =
                [shuffled[j], shuffled[i]];

        }

        return shuffled;
    }


    // =====================================
    // 5. CREATE MAP HOTSPOTS
    // =====================================

    function createGameMap() {

        places.forEach(place => {

            const [x, y, width, height] =
                place.bounds;

            const button =
                document.createElement("button");

            button.type = "button";

            button.className =
                "map-hotspot game-hotspot";

            button.dataset.placeId = place.id;

            button.setAttribute(
                "aria-label",
                place.name
            );

            button.title = place.name;

            button.style.left =
                `${x / MAP_WIDTH * 100}%`;

            button.style.top =
                `${y / MAP_HEIGHT * 100}%`;

            button.style.width =
                `${width / MAP_WIDTH * 100}%`;

            button.style.height =
                `${height / MAP_HEIGHT * 100}%`;

            button.addEventListener("click", () => {

                checkAnswer(place.id);

            });

            elements.map.appendChild(button);

        });

    }


    // =====================================
    // 6. UPDATE DASHBOARD
    // =====================================

    function updateDashboard() {

        elements.number.textContent =
            `Question ${state.currentIndex + 1} ` +
            `of ${state.questions.length}`;

        elements.score.textContent =
            state.score;

        elements.progress.max =
            state.questions.length;

        elements.progress.value =
            state.currentIndex +
            Number(state.answered);

    }


    // =====================================
    // 7. DISPLAY QUESTION
    // =====================================

    function renderQuestion() {

        const question =
            state.questions[state.currentIndex];

        state.answered = false;

        elements.category.textContent =
            question.category;

        elements.question.textContent =
            question.text;

        elements.feedback.className = "";

        elements.feedback.textContent =
            "Select a place to answer.";

        elements.nextButton.hidden = true;

        elements.map.querySelectorAll(
            ".game-hotspot"
        ).forEach(button => {

            button.disabled = false;

            button.classList.remove(
                "correct",
                "incorrect"
            );

        });

        updateDashboard();

        elements.question.focus({
            preventScroll: true
        });

    }


    // =====================================
    // 8. START GAME
    // =====================================

    function startGame() {

        state.questions =
            shuffleQuestions(questionBank);

        state.currentIndex = 0;
        state.score = 0;
        state.correctAnswers = 0;
        state.answered = false;

        elements.start.hidden = true;
        elements.results.hidden = true;
        elements.play.hidden = false;

        renderQuestion();

    }


    // =====================================
    // 9. VALIDATE ANSWER
    // =====================================

    function checkAnswer(placeId) {

        if (state.answered) {
            return;
        }

        state.answered = true;

        const question =
            state.questions[state.currentIndex];

        const correctPlace = places.find(
            place => place.id === question.answer
        );

        const isCorrect =
            placeId === question.answer;

        if (isCorrect) {

            state.score += POINTS_PER_ANSWER;

            state.correctAnswers++;

            elements.feedback.className =
                "feedback-correct";

            elements.feedback.textContent =
                `Correct! +${POINTS_PER_ANSWER} points. ` +
                correctPlace.location;

        } else {

            elements.feedback.className =
                "feedback-incorrect";

            elements.feedback.textContent =
                `Not quite. The correct answer is ` +
                `${correctPlace.name}. ` +
                correctPlace.location;

        }

        elements.map.querySelectorAll(
            ".game-hotspot"
        ).forEach(button => {

            const id = button.dataset.placeId;

            button.disabled = true;

            if (id === question.answer) {

                button.classList.add("correct");

            } else if (id === placeId) {

                button.classList.add("incorrect");

            }

        });

        updateDashboard();

        elements.nextButton.textContent =
            state.currentIndex ===
            state.questions.length - 1
                ? "See results"
                : "Next question";

        elements.nextButton.hidden = false;

        elements.nextButton.focus({
            preventScroll: true
        });

    }


    // =====================================
    // 10. NEXT QUESTION
    // =====================================

    function nextQuestion() {

        if (!state.answered) {
            return;
        }

        state.currentIndex++;

        if (
            state.currentIndex >=
            state.questions.length
        ) {

            showResults();

        } else {

            renderQuestion();

        }

    }


    // =====================================
    // 11. FINAL RESULTS
    // =====================================

    function showResults() {

        elements.play.hidden = true;
        elements.results.hidden = false;

        const total = state.questions.length;

        const incorrect =
            total - state.correctAnswers;

        const accuracy = Math.round(
            state.correctAnswers / total * 100
        );

        const maximumScore =
            total * POINTS_PER_ANSWER;

        elements.resultScore.textContent =
            `${state.score} / ${maximumScore}`;

        elements.resultCorrect.textContent =
            state.correctAnswers;

        elements.resultIncorrect.textContent =
            incorrect;

        elements.resultAccuracy.textContent =
            `${accuracy}%`;

        let message;

        if (accuracy === 100) {

            message = "Excellent work!";

        } else if (accuracy >= 70) {

            message =
                "Good job! Keep practicing.";

        } else {

            message =
                "Explore the map and try again.";

        }

        elements.resultMessage.textContent =
            message;

        elements.resultHeading.focus();

    }


    // =====================================
    // 12. EVENT LISTENERS
    // =====================================

    elements.startButton.addEventListener(
        "click",
        startGame
    );

    elements.restartButton.addEventListener(
        "click",
        startGame
    );

    elements.nextButton.addEventListener(
        "click",
        nextQuestion
    );


    // =====================================
    // 13. INITIALIZATION
    // =====================================

    createGameMap();

})();
