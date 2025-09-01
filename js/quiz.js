document.addEventListener('DOMContentLoaded', () => {
    const questions = [
        {
            q: 'In which year did the Bangladesh Liberation War take place?',
            options: ['1965', '1971', '1975', '1981'],
            answer: 1
        },
        {
            q: 'What is observed on December 16 in Bangladesh?',
            options: ['Independence Day', 'Language Movement Day', 'Victory Day', 'Constitution Day'],
            answer: 2
        },
        {
            q: 'Who delivered the historic speech on March 7, 1971?',
            options: ['Tajuddin Ahmad', 'Sheikh Mujibur Rahman', 'Ziaur Rahman', 'A. K. Khandker'],
            answer: 1
        }
    ];

    let index = 0;
    let correct = 0;
    const questionEl = document.getElementById('quiz-question');
    const optionsEl = document.getElementById('quiz-options');
    const progressEl = document.getElementById('quiz-progress');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const resultCard = document.getElementById('quiz-result');
    const resultText = document.getElementById('result-text');
    const btnRetry = document.getElementById('btn-retry');
    const btnSave = document.getElementById('btn-save');
    const leaderboard = document.getElementById('leaderboard');
    const leaderboardList = document.getElementById('leaderboard-list');

    function renderQuestion() {
        const item = questions[index];
        questionEl.textContent = `Q${index + 1}. ${item.q}`;
        optionsEl.innerHTML = '';
        item.options.forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.className = 'btn btn-outline';
            btn.textContent = opt;
            btn.onclick = () => {
                if (i === item.answer) {
                    correct += 1;
                    btn.className = 'btn btn-primary';
                } else {
                    btn.className = 'btn btn-secondary';
                }
                Array.from(optionsEl.children).forEach(c => c.disabled = true);
            };
            optionsEl.appendChild(btn);
        });
        progressEl.style.width = `${((index) / questions.length) * 100}%`;
        btnPrev.disabled = index === 0;
        btnNext.textContent = index === questions.length - 1 ? 'Finish' : 'Next';
    }

    function showResult() {
        progressEl.style.width = '100%';
        resultText.textContent = `You scored ${correct}/${questions.length}`;
        resultCard.style.display = 'block';
    }

    btnPrev.addEventListener('click', () => {
        if (index > 0) index -= 1;
        renderQuestion();
    });

    btnNext.addEventListener('click', () => {
        if (index < questions.length - 1) {
            index += 1;
            renderQuestion();
        } else {
            showResult();
        }
    });

    btnRetry.addEventListener('click', () => {
        index = 0;
        correct = 0;
        resultCard.style.display = 'none';
        leaderboard.style.display = 'none';
        renderQuestion();
    });

    btnSave.addEventListener('click', () => {
        const name = prompt('Enter your name for the leaderboard:') || 'Guest';
        const entry = { name, score: correct, total: questions.length, time: Date.now() };
        const data = JSON.parse(localStorage.getItem('lwm_leaderboard') || '[]');
        data.push(entry);
        data.sort((a, b) => b.score - a.score);
        localStorage.setItem('lwm_leaderboard', JSON.stringify(data.slice(0, 10)));
        renderLeaderboard();
    });

    function renderLeaderboard() {
        leaderboardList.innerHTML = '';
        const data = JSON.parse(localStorage.getItem('lwm_leaderboard') || '[]');
        data.forEach((e, i) => {
            const li = document.createElement('li');
            li.textContent = `${i + 1}. ${e.name} — ${e.score}/${e.total}`;
            leaderboardList.appendChild(li);
        });
        leaderboard.style.display = 'block';
    }

    renderQuestion();
});


