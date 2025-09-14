// Biology Quiz Application with Enhanced Option Shuffling - Final Fixed Version
class BiologyQuiz {
    constructor() {
        // Question bank from provided data
        this.questionBank = [
            {"id": 1, "question": "The nose of the redesigned Shinkansen bullet train is inspired by", "options": ["Kingfisher beak", "Crane beak", "Owl beak", "Heron beak"], "correct": 0},
            {"id": 2, "question": "Passive cooling in skyscrapers is inspired by", "options": ["Termite Mounds", "Earthwork Mounds", "Ant Mounds", "Spiro Mounds"], "correct": 0},
            {"id": 3, "question": "Belt movement of military tanks was inspired by", "options": ["Caterpillar Movement", "Termite Movement", "Ant Movement", "Butterfly Movement"], "correct": 0},
            {"id": 4, "question": "The gene from ____________ was used to develop genetically modified corn", "options": ["Bacillus thuringiensis", "Bacillus cereus", "Bacillus subtilis", "Bacillus anthracis"], "correct": 0},
            {"id": 5, "question": "Protein produced by Bacillus thuringiensis which has insecticide property is", "options": ["Cry Protein", "Res Protein", "Try Protein", "Taf Protein"], "correct": 0},
            {"id": 6, "question": "_______is a pollution control technique using a bioreactor containing living material", "options": ["Biofiltration", "Bioaugmentation", "Bioleaching", "Biomimetics"], "correct": 0},
            {"id": 7, "question": "A nanoparticle is a small particle that ranges between ____________", "options": ["1 to 100 nm", "1 to 100 mm", "1-1000 nm", "1-10 µm"], "correct": 0},
            {"id": 8, "question": "The tensile strength of carbon nanotubes is approximately ___ times greater than steel", "options": ["100", "10", "25", "50"], "correct": 0},
            {"id": 9, "question": "Who first used the term nanotechnology and when", "options": ["Norio Taniguchi, 1974", "Richard Feynman, 1959", "Eric Drexler, 1986", "Alexander Fleming, 1940"], "correct": 0},
            {"id": 10, "question": "The prefix nano comes from ______ word nanos which means dwarf", "options": ["Greek", "French", "Spanish", "Latin"], "correct": 0},
            {"id": 11, "question": "Prokaryotic cell size ranges from ____________ in diameter", "options": ["0.1 to 5.0 μm", "0.1 to 50 μm", "10 to 50 μm", "2 to 10 μm"], "correct": 0},
            {"id": 12, "question": "_____________do not have a true nucleus and membrane-bound organelles", "options": ["Prokaryotic cells", "Eukaryotic cells", "Plant cells", "Animal cells"], "correct": 0},
            {"id": 13, "question": "____________ protein is important constituent of eukaryotic chromosomes", "options": ["Histone", "Heme", "Cistone", "Diastone"], "correct": 0},
            {"id": 14, "question": "The asexual mode of division in prokaryotes is by", "options": ["Binary fission", "Conjugation", "Ligation", "Mitosis"], "correct": 0},
            {"id": 15, "question": "__________ can be used to observe virus", "options": ["Electron Microscope", "Light Microscope", "Naked eye", "Fluorescent microscope"], "correct": 0},
            {"id": 16, "question": "Cell wall of bacterial cell is composed of", "options": ["Peptidoglycan", "Protein", "Cellulose", "Chitin"], "correct": 0},
            {"id": 17, "question": "Gram Positive bacteria have thick layer of ___________", "options": ["Peptidoglycan", "Chitin", "Mannose", "Teichoic Acid"], "correct": 0},
            {"id": 18, "question": "__________ needs to enter a living thing to perform its only function, which is to replicate", "options": ["Virus", "Bacteria", "Fungi", "Yeast"], "correct": 0},
            {"id": 19, "question": "Which of the following is a eukaryotic cell?", "options": ["Protozoan", "Virus", "Bacteria", "None of these"], "correct": 0},
            {"id": 20, "question": "The cell wall is present in", "options": ["Only plant cells", "Only animal cells", "Plant and animal cells", "Protozoans"], "correct": 0},
            {"id": 21, "question": "Cell membrane is made up of", "options": ["Phospholipid bilayer", "Phospholipid trilayer", "Glycolipid layer", "Phospholipid layer"], "correct": 0},
            {"id": 22, "question": "___________ positions the organelles in a cell", "options": ["Cytoskeleton", "Cytoplasm", "Cell membrane", "Cell wall"], "correct": 0},
            {"id": 23, "question": "The function of ribosomes is _____", "options": ["Protein synthesis", "Chromatin synthesis", "Endoplasmic reticulum synthesis", "Enzyme synthesis"], "correct": 0},
            {"id": 24, "question": "In eukaryotic cells DNA is ________", "options": ["Linear", "Circular", "Irregular", "Flat"], "correct": 0},
            {"id": 25, "question": "The molecule that functions as energy for cells is ________", "options": ["Adenosine Tri Phosphate", "Adenosine Di Phosphate", "Adenosine Mono Phosphate", "Adenosine Phosphate"], "correct": 0},
            {"id": 26, "question": "Fatty acids with no double bonds are ________", "options": ["Saturated", "Unsaturated", "Transaturated", "Cisaturated"], "correct": 0},
            {"id": 27, "question": "The general formula for carbohydrates is ___", "options": ["Cn(H2O)n", "Cn+1(H2O)n", "Cn(H2nO)n", "Cn+1(H2nO)n2"], "correct": 0},
            {"id": 28, "question": "Amino acids are joined by _______ bonds", "options": ["Peptide bond", "Phosphodiester bond", "Hydroxyl bond", "Amine bond"], "correct": 0},
            {"id": 29, "question": "In RNA, the nitrogenous base __________ is replaced by uracil", "options": ["Thymine", "Adenine", "Guanine", "Cytosine"], "correct": 0},
            {"id": 30, "question": "The strands of DNA run _______ to each other", "options": ["Anti-parallel", "Parallel", "Obtuse", "Horizontal"], "correct": 0},
            {"id": 31, "question": "What is the source of energy for photosynthesis to take place?", "options": ["Light", "ATP", "Water", "Oxygen"], "correct": 0},
            {"id": 32, "question": "Calvin's cycle takes place in the _______", "options": ["Stroma", "Thylakoids", "Grana", "Chlorophyll"], "correct": 0},
            {"id": 33, "question": "The process by which cell breaks down glucose to give ATP is _______", "options": ["Respiration", "Photosynthesis", "Mitosis", "Meiosis"], "correct": 0},
            {"id": 34, "question": "In aerobic respiration, one glucose molecule releases _____ molecules of ATP", "options": ["38", "2", "22", "18"], "correct": 0},
            {"id": 35, "question": "Glucose breaks down to form two pyruvate molecules in _", "options": ["Glycolysis", "Krebs cycle", "Electron transport chain", "Photosynthesis"], "correct": 0},
            {"id": 36, "question": "Which of the following is not a step in mitosis?", "options": ["Interphase", "Prophase", "Metaphase", "Anaphase"], "correct": 0},
            {"id": 37, "question": "Cell grows and prepares for mitosis in ________ step", "options": ["Interphase", "Prophase", "Metaphase", "Anaphase"], "correct": 0},
            {"id": 38, "question": "After cell division the divided cells are referred to as _______ cells", "options": ["Daughter", "Son", "Offspring", "Product"], "correct": 0},
            {"id": 39, "question": "In cytokinesis ________", "options": ["Two daughter cells are formed", "Two chromosomes are formed", "Chromatids divide", "Spindle fibres are formed"], "correct": 0},
            {"id": 40, "question": "In photosynthesis raw materials are _______", "options": ["Carbon dioxide and water", "Oxygen and water", "Hydrogen and water", "Carbon dioxide and Oxygen"], "correct": 0}
        ];

        // Admin credentials
        this.adminCredentials = {
            username: "WHITEDEV",
            password: "HAREKRSNA"
        };

        // Quiz state
        this.currentQuestions = [];
        this.currentQuestionIndex = 0;
        this.userAnswers = {};
        this.studentName = '';
        this.startTime = null;
        this.endTime = null;
        this.timer = null;
        this.timeRemaining = 20 * 60; // 20 minutes in seconds
        this.results = null;
    }

    init() {
        console.log('Initializing Biology Quiz with Enhanced Shuffling...');
        this.initializeStorage();
        this.attachEventListeners();
        this.showScreen('welcomeScreen');
        
        // Focus name input
        setTimeout(() => {
            const nameInput = document.getElementById('studentName');
            if (nameInput) {
                nameInput.focus();
            }
        }, 200);
    }

    initializeStorage() {
        try {
            const saved = localStorage.getItem('biologyQuizData');
            if (!saved) {
                localStorage.setItem('biologyQuizData', JSON.stringify([]));
            }
        } catch (e) {
            console.warn('localStorage not available');
        }
    }

    attachEventListeners() {
        // Use event delegation and direct assignment
        document.addEventListener('click', this.handleGlobalClick.bind(this));
        document.addEventListener('keypress', this.handleGlobalKeypress.bind(this));
    }

    handleGlobalClick(event) {
        const target = event.target;
        const id = target.id;
        
        // Handle all button clicks
        switch (id) {
            case 'startQuiz':
                event.preventDefault();
                this.startQuiz();
                break;
            case 'adminGear':
                event.preventDefault();
                this.showAdminModal();
                break;
            case 'prevQuestion':
                event.preventDefault();
                this.navigateQuestion(-1);
                break;
            case 'nextQuestion':
                event.preventDefault();
                this.navigateQuestion(1);
                break;
            case 'submitQuiz':
                event.preventDefault();
                this.submitQuiz();
                break;
            case 'reviewAnswers':
                event.preventDefault();
                this.showReviewScreen();
                break;
            case 'retakeQuiz':
                event.preventDefault();
                this.retakeQuiz();
                break;
            case 'backToResults':
                event.preventDefault();
                this.showResults();
                break;
            case 'closeAdminModal':
            case 'cancelAdminLogin':
                event.preventDefault();
                this.hideAdminModal();
                break;
            case 'adminLogin':
                event.preventDefault();
                this.handleAdminLogin();
                break;
            case 'adminLogout':
                event.preventDefault();
                this.adminLogout();
                break;
            case 'exportData':
                event.preventDefault();
                this.exportData();
                break;
        }

        // Handle option selection
        if (target.closest('.option')) {
            const option = target.closest('.option');
            const value = parseInt(option.dataset.value);
            const question = this.currentQuestions[this.currentQuestionIndex];
            this.selectAnswer(question.id, value);
        }

        // Handle modal backdrop
        if (target.id === 'adminModal') {
            this.hideAdminModal();
        }
    }

    handleGlobalKeypress(event) {
        if (event.key === 'Enter') {
            const target = event.target;
            if (target.id === 'studentName') {
                event.preventDefault();
                this.startQuiz();
            } else if (target.id === 'adminPassword') {
                event.preventDefault();
                this.handleAdminLogin();
            }
        }
    }

    // Enhanced shuffling function for options within questions
    shuffleQuestionOptions(question) {
        const shuffledQuestion = { ...question };
        const originalOptions = [...question.options];
        const originalCorrect = question.correct;
        
        // Create array of indices and shuffle
        const indices = [0, 1, 2, 3];
        for (let i = indices.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [indices[i], indices[j]] = [indices[j], indices[i]];
        }
        
        // Reorder options and update correct answer
        shuffledQuestion.options = indices.map(index => originalOptions[index]);
        shuffledQuestion.correct = indices.indexOf(originalCorrect);
        
        return shuffledQuestion;
    }

    startQuiz() {
        console.log('Starting quiz...');
        
        const nameInput = document.getElementById('studentName');
        const name = nameInput ? nameInput.value.trim() : '';
        
        if (!name) {
            alert('Please enter your name to start the quiz.');
            if (nameInput) nameInput.focus();
            return;
        }

        this.studentName = name;
        this.setupQuizWithShuffling();
        this.showScreen('quizScreen');
        this.startTimer();
    }

    setupQuizWithShuffling() {
        console.log('Setting up quiz with enhanced shuffling...');
        
        // Shuffle questions
        this.currentQuestions = [...this.questionBank].sort(() => Math.random() - 0.5);
        
        // Shuffle options within each question
        this.currentQuestions = this.currentQuestions.map(question => 
            this.shuffleQuestionOptions(question)
        );
        
        this.currentQuestionIndex = 0;
        this.userAnswers = {};
        this.startTime = new Date();
        
        const totalEl = document.getElementById('totalQuestions');
        if (totalEl) totalEl.textContent = this.currentQuestions.length;
        
        this.displayQuestion();
    }

    startTimer() {
        this.timeRemaining = 20 * 60;
        this.updateTimerDisplay();
        
        if (this.timer) clearInterval(this.timer);
        
        this.timer = setInterval(() => {
            this.timeRemaining--;
            this.updateTimerDisplay();
            
            const timerEl = document.querySelector('.timer');
            if (this.timeRemaining <= 300 && timerEl) {
                timerEl.classList.add('warning');
            }
            
            if (this.timeRemaining <= 0) {
                this.submitQuiz();
            }
        }, 1000);
    }

    updateTimerDisplay() {
        const minutes = Math.floor(this.timeRemaining / 60);
        const seconds = this.timeRemaining % 60;
        const timeEl = document.getElementById('timeDisplay');
        if (timeEl) {
            timeEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
    }

    displayQuestion() {
        const question = this.currentQuestions[this.currentQuestionIndex];
        const questionNum = this.currentQuestionIndex + 1;
        
        const currentEl = document.getElementById('currentQuestion');
        const textEl = document.getElementById('questionText');
        
        if (currentEl) currentEl.textContent = questionNum;
        if (textEl) textEl.textContent = question.question;
        
        // Update progress
        const progress = (questionNum / this.currentQuestions.length) * 100;
        const progressEl = document.getElementById('progressFill');
        if (progressEl) progressEl.style.width = `${progress}%`;
        
        this.displayOptions(question);
        this.updateNavigationButtons();
    }

    displayOptions(question) {
        const container = document.getElementById('optionsContainer');
        if (!container) return;
        
        container.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionEl = document.createElement('div');
            optionEl.className = 'option';
            optionEl.dataset.value = index;
            
            if (this.userAnswers[question.id] === index) {
                optionEl.classList.add('selected');
            }
            
            optionEl.innerHTML = `
                <span class="option-label">${String.fromCharCode(65 + index)}</span>
                <span class="option-text">${option}</span>
            `;
            
            container.appendChild(optionEl);
        });
    }

    updateNavigationButtons() {
        const prevBtn = document.getElementById('prevQuestion');
        const nextBtn = document.getElementById('nextQuestion');
        const submitBtn = document.getElementById('submitQuiz');
        
        if (prevBtn) {
            prevBtn.style.display = this.currentQuestionIndex > 0 ? 'inline-flex' : 'none';
        }
        
        const isLast = this.currentQuestionIndex === this.currentQuestions.length - 1;
        
        if (nextBtn) nextBtn.style.display = isLast ? 'none' : 'inline-flex';
        if (submitBtn) submitBtn.style.display = isLast ? 'inline-flex' : 'none';
    }

    selectAnswer(questionId, answerIndex) {
        this.userAnswers[questionId] = answerIndex;
        
        // Update visual selection
        document.querySelectorAll('.option').forEach(opt => {
            opt.classList.remove('selected');
        });
        
        const selectedOpt = document.querySelector(`[data-value="${answerIndex}"]`);
        if (selectedOpt) selectedOpt.classList.add('selected');
    }

    navigateQuestion(direction) {
        const newIndex = this.currentQuestionIndex + direction;
        if (newIndex >= 0 && newIndex < this.currentQuestions.length) {
            this.currentQuestionIndex = newIndex;
            this.displayQuestion();
        }
    }

    submitQuiz() {
        if (this.timer) clearInterval(this.timer);
        this.endTime = new Date();
        this.calculateResults();
        this.saveQuizData();
        this.showResults();
    }

    calculateResults() {
        let correct = 0, wrong = 0, unanswered = 0;
        
        this.currentQuestions.forEach(q => {
            const answer = this.userAnswers[q.id];
            if (answer === undefined) unanswered++;
            else if (answer === q.correct) correct++;
            else wrong++;
        });
        
        this.results = {
            correct, wrong, unanswered,
            total: this.currentQuestions.length,
            percentage: Math.round((correct / this.currentQuestions.length) * 100),
            timeTaken: this.endTime - this.startTime
        };
    }

    showResults() {
        const { correct, wrong, unanswered, percentage, timeTaken } = this.results;
        
        const scoreEl = document.getElementById('scorePercent');
        const nameEl = document.getElementById('resultStudentName');
        const correctEl = document.getElementById('correctAnswers');
        const wrongEl = document.getElementById('wrongAnswers');
        const unansweredEl = document.getElementById('unansweredQuestions');
        const timeEl = document.getElementById('timeTaken');
        
        if (scoreEl) scoreEl.textContent = `${percentage}%`;
        if (nameEl) nameEl.textContent = this.studentName;
        if (correctEl) correctEl.textContent = correct;
        if (wrongEl) wrongEl.textContent = wrong;
        if (unansweredEl) unansweredEl.textContent = unanswered;
        
        const minutes = Math.floor(timeTaken / 60000);
        const seconds = Math.floor((timeTaken % 60000) / 1000);
        if (timeEl) timeEl.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        // Update score circle
        const circle = document.querySelector('.score-circle');
        if (circle) {
            const deg = (percentage / 100) * 360;
            circle.style.background = `conic-gradient(var(--color-primary) ${deg}deg, rgba(50, 184, 198, 0.1) ${deg}deg)`;
        }
        
        this.showScreen('resultsScreen');
    }

    showReviewScreen() {
        const { correct, wrong, unanswered } = this.results;
        
        const correctEl = document.getElementById('reviewCorrect');
        const wrongEl = document.getElementById('reviewWrong');
        const unansweredEl = document.getElementById('reviewUnanswered');
        
        if (correctEl) correctEl.textContent = correct;
        if (wrongEl) wrongEl.textContent = wrong;
        if (unansweredEl) unansweredEl.textContent = unanswered;
        
        this.generateReviewContent();
        this.showScreen('reviewScreen');
    }

    generateReviewContent() {
        const container = document.getElementById('reviewContainer');
        if (!container) return;
        
        container.innerHTML = '';
        
        this.currentQuestions.forEach((question, index) => {
            const userAnswer = this.userAnswers[question.id];
            const isCorrect = userAnswer === question.correct;
            const isUnanswered = userAnswer === undefined;
            
            let status = 'unanswered';
            let icon = '❓';
            if (!isUnanswered) {
                status = isCorrect ? 'correct' : 'wrong';
                icon = isCorrect ? '✅' : '❌';
            }
            
            const reviewEl = document.createElement('div');
            reviewEl.className = `review-question ${status}`;
            
            let optionsHTML = '';
            question.options.forEach((option, optIndex) => {
                const isCorrectOpt = optIndex === question.correct;
                const isUserOpt = optIndex === userAnswer;
                
                let optClass = '';
                let optIcon = '';
                
                if (isCorrectOpt) {
                    optClass = 'correct';
                    optIcon = '✅';
                } else if (isUserOpt && !isCorrectOpt) {
                    optClass = 'user-wrong';
                    optIcon = '❌';
                }
                
                optionsHTML += `
                    <div class="review-option ${optClass}">
                        <span class="review-option-label">${String.fromCharCode(65 + optIndex)}</span>
                        <span class="review-option-text">${option}</span>
                        ${optIcon ? `<span class="review-option-icon">${optIcon}</span>` : ''}
                    </div>
                `;
            });
            
            reviewEl.innerHTML = `
                <div class="review-question-header">
                    <span class="review-question-number">Q${index + 1}</span>
                    <span class="review-status-icon">${icon}</span>
                </div>
                <div class="review-question-text">${question.question}</div>
                <div class="review-options">${optionsHTML}</div>
            `;
            
            container.appendChild(reviewEl);
        });
    }

    saveQuizData() {
        try {
            const data = JSON.parse(localStorage.getItem('biologyQuizData') || '[]');
            data.push({
                name: this.studentName,
                score: this.results.percentage,
                correct: this.results.correct,
                wrong: this.results.wrong,
                unanswered: this.results.unanswered,
                timeTaken: this.results.timeTaken,
                date: new Date().toISOString(),
                answers: { ...this.userAnswers }
            });
            localStorage.setItem('biologyQuizData', JSON.stringify(data));
        } catch (e) {
            console.warn('Could not save quiz data');
        }
    }

    retakeQuiz() {
        this.userAnswers = {};
        this.currentQuestionIndex = 0;
        this.results = null;
        
        const timer = document.querySelector('.timer');
        if (timer) timer.classList.remove('warning');
        
        this.showScreen('welcomeScreen');
        
        const nameInput = document.getElementById('studentName');
        if (nameInput) {
            nameInput.value = '';
            setTimeout(() => nameInput.focus(), 100);
        }
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        const target = document.getElementById(screenId);
        if (target) target.classList.add('active');
    }

    // Admin functions
    showAdminModal() {
        const modal = document.getElementById('adminModal');
        if (modal) {
            modal.classList.remove('hidden');
            const username = document.getElementById('adminUsername');
            if (username) setTimeout(() => username.focus(), 100);
        }
    }

    hideAdminModal() {
        const modal = document.getElementById('adminModal');
        const error = document.getElementById('adminError');
        const username = document.getElementById('adminUsername');
        const password = document.getElementById('adminPassword');
        
        if (modal) modal.classList.add('hidden');
        if (error) error.classList.add('hidden');
        if (username) username.value = '';
        if (password) password.value = '';
    }

    handleAdminLogin() {
        const username = document.getElementById('adminUsername');
        const password = document.getElementById('adminPassword');
        const error = document.getElementById('adminError');
        
        const user = username ? username.value : '';
        const pass = password ? password.value : '';
        
        if (user === this.adminCredentials.username && pass === this.adminCredentials.password) {
            this.hideAdminModal();
            this.showAdminDashboard();
        } else {
            if (error) {
                error.textContent = 'Invalid username or password';
                error.classList.remove('hidden');
            }
        }
    }

    showAdminDashboard() {
        this.loadAdminData();
        this.showScreen('adminScreen');
    }

    loadAdminData() {
        try {
            const data = JSON.parse(localStorage.getItem('biologyQuizData') || '[]');
            
            const total = data.length;
            const average = total > 0 ? Math.round(data.reduce((sum, entry) => sum + entry.score, 0) / total) : 0;
            
            const totalEl = document.getElementById('totalParticipants');
            const avgEl = document.getElementById('averageScore');
            const rateEl = document.getElementById('completionRate');
            
            if (totalEl) totalEl.textContent = total;
            if (avgEl) avgEl.textContent = `${average}%`;
            if (rateEl) rateEl.textContent = '100%';
            
            const tbody = document.getElementById('participantTableBody');
            if (tbody) {
                tbody.innerHTML = '';
                data.forEach(entry => {
                    const row = document.createElement('tr');
                    const date = new Date(entry.date).toLocaleDateString();
                    const minutes = Math.floor(entry.timeTaken / 60000);
                    const seconds = Math.floor((entry.timeTaken % 60000) / 1000);
                    const time = `${minutes}:${seconds.toString().padStart(2, '0')}`;
                    
                    row.innerHTML = `
                        <td>${entry.name}</td>
                        <td>${entry.score}%</td>
                        <td>${entry.correct}</td>
                        <td>${entry.wrong}</td>
                        <td>${entry.unanswered}</td>
                        <td>${time}</td>
                        <td>${date}</td>
                    `;
                    tbody.appendChild(row);
                });
            }
        } catch (e) {
            console.warn('Error loading admin data');
        }
    }

    adminLogout() {
        this.showScreen('welcomeScreen');
    }

    exportData() {
        try {
            const data = JSON.parse(localStorage.getItem('biologyQuizData') || '[]');
            if (data.length === 0) {
                alert('No data to export');
                return;
            }
            
            const headers = ['Name', 'Score (%)', 'Correct', 'Wrong', 'Unanswered', 'Time Taken', 'Date'];
            const csv = [
                headers.join(','),
                ...data.map(entry => {
                    const date = new Date(entry.date).toLocaleDateString();
                    const minutes = Math.floor(entry.timeTaken / 60000);
                    const seconds = Math.floor((entry.timeTaken % 60000) / 1000);
                    const time = `${minutes}:${seconds.toString().padStart(2, '0')}`;
                    
                    return [
                        `"${entry.name}"`,
                        entry.score,
                        entry.correct,
                        entry.wrong,
                        entry.unanswered,
                        time,
                        date
                    ].join(',');
                })
            ].join('\n');
            
            const blob = new Blob([csv], { type: 'text/csv' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `biology_quiz_${new Date().toISOString().split('T')[0]}.csv`;
            link.click();
        } catch (e) {
            alert('Error exporting data');
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing quiz...');
    window.biologyQuiz = new BiologyQuiz();
    window.biologyQuiz.init();
});