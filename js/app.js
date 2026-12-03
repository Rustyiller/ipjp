document.addEventListener('DOMContentLoaded', () => {
    // Referencje ekranów
    const mainScreen = document.getElementById('main-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const quizResultsScreen = document.getElementById('quiz-results-screen');
    const tfScreen = document.getElementById('tf-screen');
    const tfResultsScreen = document.getElementById('tf-results-screen');
    const mapScreen = document.getElementById('map-screen');
    const audioScreen = document.getElementById('audio-screen');

    // Przyciski nawigacyjne ekranu głównego
    const btnQuiz = document.getElementById('btn-quiz');
    const btnTrueFalse = document.getElementById('btn-true-false');
    const btnMap = document.getElementById('btn-map');
    const btnAudio = document.getElementById('btn-audio');

    // Przyciski powrotu (klasyczny quiz, mapa i audio)
    const quizBack = document.getElementById('quiz-back');
    const resultsHomeBtn = document.getElementById('results-home-btn');
    const mapBack = document.getElementById('map-back');
    const audioBack = document.getElementById('audio-back-btn');
    const retryBtn = document.getElementById('retry-btn');

    // Elementy klasycznego quizu
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const explanationBox = document.getElementById('explanation-box');
    const explanationText = document.getElementById('explanation-text');
    const nextQuestionBtn = document.getElementById('next-question-btn');
    const progressIndicator = document.getElementById('progress-indicator');

    // Elementy podsumowania klasycznego quizu
    const scoreNumber = document.getElementById('score-number');
    const totalQuestionsNum = document.getElementById('total-questions-num');
    const scorePercentage = document.getElementById('score-percentage');

    // Elementy quizu PRAWDA CZY FAŁSZ
    const tfBackBtn = document.getElementById('tf-back');
    const tfTrueBtn = document.getElementById('tf-btn-true');
    const tfFalseBtn = document.getElementById('tf-btn-false');
    const tfNextBtn = document.getElementById('tf-next-question-btn');
    const tfRetryBtn = document.getElementById('tf-retry-btn');
    const tfHomeBtn = document.getElementById('tf-home-btn');

    const tfProgressEl = document.getElementById('tf-progress-indicator');
    const tfQuestionTextEl = document.getElementById('tf-question-text');
    const tfExplanationBox = document.getElementById('tf-explanation-box');
    const tfVerdictHeading = document.getElementById('tf-verdict-heading');
    const tfExplanationText = document.getElementById('tf-explanation-text');
    const tfScoreNumber = document.getElementById('tf-score-number');
    const tfTotalQuestionsNum = document.getElementById('tf-total-questions-num');
    const tfScorePercentage = document.getElementById('tf-score-percentage');
    const tfResultMessage = document.getElementById('tf-result-message');

    // Odtwarzacz wideo
    const localVideo = document.getElementById('local-video');

    // Odtwarzacz dźwięku
    const mainAudio = document.getElementById('main-audio');
    const audioToggleBtn = document.getElementById('audio-toggle-btn');
    const audioRestartBtn = document.getElementById('audio-restart-btn');
    const audioStatus = document.getElementById('audio-status');

    // Zmienne stanu – klasyczny quiz
    let currentQuestionIndex = 0;
    let score = 0;
    let answered = false;

    // Zmienne stanu – Prawda czy fałsz (15 losowych pytań z puli)
    const TF_QUESTIONS_PER_ROUND = 15;
    let tfRoundQuestions = [];
    let tfCurrentIndex = 0;
    let tfScore = 0;
    let tfAnswered = false;

    // Zatrzymanie i reset odtwarzacza audio
    function stopAudio() {
        if (!mainAudio) return;
        mainAudio.pause();
        mainAudio.currentTime = 0;
        if (audioToggleBtn) {
            audioToggleBtn.textContent = '▶ Odtwórz';
        }
        if (audioStatus) {
            audioStatus.textContent = 'Gotowe do odtworzenia';
        }
    }

    // Funkcja przełączania ekranów
    function showScreen(screen) {
        if (!screen) return;
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        screen.classList.add('active');

        // Jeśli wychodzimy z mapy, zatrzymaj wideo
        if (screen !== mapScreen && localVideo) {
            localVideo.pause();
            localVideo.currentTime = 0;
        }

        // Jeśli wychodzimy z ekranu odsłuchu, zatrzymaj dźwięk
        if (screen !== audioScreen) {
            stopAudio();
        }
    }

    // Tasowanie tablicy (algorytm Fishera-Yatesa)
    function shuffleArray(items) {
        const copy = [...items];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    // ==========================================
    // NAWIGACJA EKRANU GŁÓWNEGO I POWROTY
    // ==========================================
    if (btnQuiz) {
        btnQuiz.addEventListener('click', () => {
            startQuiz();
            showScreen(quizScreen);
        });
    }

    if (btnTrueFalse) {
        btnTrueFalse.addEventListener('click', () => {
            startTrueFalseRound();
            showScreen(tfScreen);
        });
    }

    if (btnMap) {
        btnMap.addEventListener('click', () => {
            showScreen(mapScreen);
        });
    }

    if (btnAudio) {
        btnAudio.addEventListener('click', () => {
            stopAudio();
            showScreen(audioScreen);
        });
    }

    if (quizBack) quizBack.addEventListener('click', () => showScreen(mainScreen));
    if (resultsHomeBtn) resultsHomeBtn.addEventListener('click', () => showScreen(mainScreen));
    if (tfBackBtn) tfBackBtn.addEventListener('click', () => showScreen(mainScreen));
    if (tfHomeBtn) tfHomeBtn.addEventListener('click', () => showScreen(mainScreen));

    if (mapBack) {
        mapBack.addEventListener('click', () => {
            if (localVideo) {
                localVideo.pause();
                localVideo.currentTime = 0;
            }
            showScreen(mainScreen);
        });
    }

    if (audioBack) {
        audioBack.addEventListener('click', () => {
            stopAudio();
            showScreen(mainScreen);
        });
    }

    // ==========================================
    // OBSŁUGA ODTWARZACZA DŹWIĘKU
    // ==========================================
    if (audioToggleBtn && mainAudio) {
        audioToggleBtn.addEventListener('click', () => {
            if (mainAudio.paused) {
                mainAudio.play().then(() => {
                    audioToggleBtn.textContent = '⏸ Wstrzymaj';
                    if (audioStatus) audioStatus.textContent = 'Trwa odtwarzanie...';
                }).catch(() => {
                    if (audioStatus) audioStatus.textContent = 'Nie udało się odtworzyć pliku dźwiękowego.';
                });
            } else {
                mainAudio.pause();
                audioToggleBtn.textContent = '▶ Wznów';
                if (audioStatus) audioStatus.textContent = 'Wstrzymano';
            }
        });

        mainAudio.addEventListener('ended', () => {
            audioToggleBtn.textContent = '▶ Odtwórz ponownie';
            if (audioStatus) audioStatus.textContent = 'Odtwarzanie zakończone';
        });

        mainAudio.addEventListener('error', () => {
            if (audioStatus) {
                audioStatus.textContent = 'Brak pliku audio lub nieobsługiwany format.';
            }
        });
    }

    if (audioRestartBtn && mainAudio) {
        audioRestartBtn.addEventListener('click', () => {
            mainAudio.currentTime = 0;
            mainAudio.play().then(() => {
                if (audioToggleBtn) audioToggleBtn.textContent = '⏸ Wstrzymaj';
                if (audioStatus) audioStatus.textContent = 'Odtwarzanie od początku...';
            }).catch(() => {
                if (audioStatus) audioStatus.textContent = 'Nie udało się odtworzyć pliku dźwiękowego.';
            });
        });
    }

    // ==========================================
    // LOGIKA KLASYCZNEGO QUIZU
    // ==========================================
    function startQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        loadQuestion();
    }

    function loadQuestion() {
        answered = false;
        const q = quizData[currentQuestionIndex];
        progressIndicator.textContent = `Pytanie ${currentQuestionIndex + 1} z ${quizData.length}`;
        questionText.textContent = q.question;

        optionsContainer.innerHTML = '';
        explanationBox.classList.add('hidden');
        nextQuestionBtn.classList.add('hidden');

        q.options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.classList.add('option-btn');
            btn.textContent = opt;
            btn.addEventListener('click', () => selectOption(index, btn));
            optionsContainer.appendChild(btn);
        });
    }

    function selectOption(selectedIndex, selectedBtn) {
        if (answered) return;
        answered = true;

        const q = quizData[currentQuestionIndex];
        const optionButtons = optionsContainer.querySelectorAll('.option-btn');

        if (selectedIndex === q.correct) {
            selectedBtn.classList.add('correct');
            score++;
        } else {
            selectedBtn.classList.add('incorrect');
            optionButtons[q.correct].classList.add('correct');
        }

        // Zablokuj wszystkie przyciski opcji
        optionButtons.forEach(btn => btn.disabled = true);

        // Pokaż wyjaśnienie i przycisk następnego pytania
        explanationText.textContent = q.explanation;
        explanationBox.classList.remove('hidden');
        nextQuestionBtn.classList.remove('hidden');
    }

    if (nextQuestionBtn) {
        nextQuestionBtn.addEventListener('click', () => {
            currentQuestionIndex++;
            if (currentQuestionIndex < quizData.length) {
                loadQuestion();
            } else {
                showResults();
            }
        });
    }

    if (retryBtn) {
        retryBtn.addEventListener('click', () => {
            startQuiz();
            showScreen(quizScreen);
        });
    }

    function showResults() {
        scoreNumber.textContent = score;
        totalQuestionsNum.textContent = quizData.length;
        const percentage = Math.round((score / quizData.length) * 100);
        scorePercentage.textContent = `${percentage}%`;
        showScreen(quizResultsScreen);
    }

    // ==========================================
    // LOGIKA QUIZU: PRAWDA CZY FAŁSZ (15 PYTAŃ)
    // ==========================================
    function startTrueFalseRound() {
        const pool = typeof TRUE_FALSE_QUESTIONS !== 'undefined' ? TRUE_FALSE_QUESTIONS : [];
        tfRoundQuestions = shuffleArray(pool).slice(0, Math.min(TF_QUESTIONS_PER_ROUND, pool.length));
        tfCurrentIndex = 0;
        tfScore = 0;
        tfAnswered = false;
        renderTrueFalseQuestion();
    }

    function renderTrueFalseQuestion() {
        const current = tfRoundQuestions[tfCurrentIndex];
        if (!current) return;

        tfAnswered = false;
        tfProgressEl.textContent = `Pytanie ${tfCurrentIndex + 1} z ${tfRoundQuestions.length}`;
        tfQuestionTextEl.textContent = current.statement;

        [tfTrueBtn, tfFalseBtn].forEach((btn) => {
            if (!btn) return;
            btn.disabled = false;
            btn.classList.remove('correct', 'incorrect');
        });

        tfExplanationBox.classList.add('hidden');
        tfNextBtn.classList.add('hidden');
        tfNextBtn.textContent =
            tfCurrentIndex === tfRoundQuestions.length - 1
                ? 'Zobacz podsumowanie'
                : 'Następne pytanie';
    }

    function handleTrueFalseAnswer(userChoiceIsTrue) {
        if (tfAnswered) return;
        const current = tfRoundQuestions[tfCurrentIndex];
        if (!current) return;

        tfAnswered = true;
        const isCorrect = userChoiceIsTrue === current.isTrue;
        if (isCorrect) {
            tfScore++;
        }

        [tfTrueBtn, tfFalseBtn].forEach((btn) => {
            if (btn) btn.disabled = true;
        });

        const selectedBtn = userChoiceIsTrue ? tfTrueBtn : tfFalseBtn;
        const correctBtn = current.isTrue ? tfTrueBtn : tfFalseBtn;

        if (isCorrect) {
            selectedBtn.classList.add('correct');
            tfVerdictHeading.textContent = 'Dobrze! Wyjaśnienie:';
        } else {
            selectedBtn.classList.add('incorrect');
            correctBtn.classList.add('correct');
            const correctLabel = current.isTrue ? 'PRAWDA' : 'FAŁSZ';
            tfVerdictHeading.textContent = `Błąd – poprawna odpowiedź to ${correctLabel}. Wyjaśnienie:`;
        }

        tfExplanationText.textContent = current.explanation;
        tfExplanationBox.classList.remove('hidden');
        tfNextBtn.classList.remove('hidden');
    }

    function showTrueFalseResults() {
        const total = tfRoundQuestions.length || TF_QUESTIONS_PER_ROUND;
        const percentage = total > 0 ? Math.round((tfScore / total) * 100) : 0;

        tfScoreNumber.textContent = tfScore;
        tfTotalQuestionsNum.textContent = total;
        tfScorePercentage.textContent = `${percentage}%`;

        if (percentage >= 90) {
            tfResultMessage.textContent = 'Znakomity wynik! Świetnie rozróżniasz fakty historyczne o Marszałku.';
        } else if (percentage >= 60) {
            tfResultMessage.textContent = 'Bardzo dobra znajomość historii! Możesz spróbować kolejnego losowania 15 pytań.';
        } else {
            tfResultMessage.textContent = 'Dobry początek! Każde wybrane wyjaśnienie przybliża do pełnej wiedzy.';
        }

        showScreen(tfResultsScreen);
    }

    if (tfTrueBtn) {
        tfTrueBtn.addEventListener('click', () => handleTrueFalseAnswer(true));
    }

    if (tfFalseBtn) {
        tfFalseBtn.addEventListener('click', () => handleTrueFalseAnswer(false));
    }

    if (tfNextBtn) {
        tfNextBtn.addEventListener('click', () => {
            tfCurrentIndex++;
            if (tfCurrentIndex < tfRoundQuestions.length) {
                renderTrueFalseQuestion();
            } else {
                showTrueFalseResults();
            }
        });
    }

    if (tfRetryBtn) {
        tfRetryBtn.addEventListener('click', () => {
            startTrueFalseRound();
            showScreen(tfScreen);
        });
    }
});