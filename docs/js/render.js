const parseDate = (dateString) => {
    const [day, month, year] = dateString.split('.');
    return new Date(Number(year), Number(month) - 1, Number(day));
};

const isWithinLastWeek = (dateString) => {
    const workoutDate = parseDate(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const weekAgo = new Date(today);
    weekAgo.setDate(today.getDate() - 7);
    return workoutDate >= weekAgo && workoutDate <= today;
};

const calculateStreak = (workouts) => {
    if (workouts.length === 0) return 0;
    const uniqueDates = [...new Set(workouts.map(w => w.date))];
    uniqueDates.sort((a, b) => parseDate(b) - parseDate(a));
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const firstDate = parseDate(uniqueDates[0]);
    const diffFromToday = Math.floor((today - firstDate) / (1000 * 60 * 60 * 24));
    if (diffFromToday > 1) return 0;
    let streak = 0;
    for (let i = 0; i < uniqueDates.length - 1; i++) {
        const current = parseDate(uniqueDates[i]);
        const next = parseDate(uniqueDates[i + 1]);
        const diff = Math.floor((current - next) / (1000 * 60 * 60 * 24));
        streak += 1;
        if (diff !== 1) break;
    }
    if (uniqueDates.length > 0) streak += 1;
    return streak;
};

const calculateStatistics = (workouts) => ({
    totalWorkouts: workouts.length,
    weekWorkouts: workouts.filter(w => isWithinLastWeek(w.date)).length,
    streakDays: calculateStreak(workouts)
});

const escapeHtml = (text) => {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
};

const renderWorkouts = (workouts, searchQuery) => {
    const list = document.getElementById('workouts-list');
    const filtered = workouts.filter(w =>
        w.title.toLowerCase().includes((searchQuery || '').toLowerCase())
    );
    if (filtered.length === 0) {
        const msg = workouts.length === 0 ? 'Пока нет тренировок. Добавь первую!' : 'Ничего не найдено 🔍';
        list.innerHTML = `<p class="empty-state">${msg}</p>`;
        return;
    }
    list.innerHTML = filtered.map(w => `
        <div class="workout-card" data-id="${w.id}">
            <div class="workout-card__info">
                <div class="workout-card__title">${escapeHtml(w.title)}</div>
                <div class="workout-card__date">📅 ${w.date}</div>
            </div>
            <button class="btn btn--danger delete-btn" data-id="${w.id}">Удалить</button>
        </div>
    `).join('');
};

const renderStatistics = (workouts) => {
    const { totalWorkouts, weekWorkouts, streakDays } = calculateStatistics(workouts);
    document.getElementById('total-workouts').textContent = totalWorkouts;
    document.getElementById('week-workouts').textContent = weekWorkouts;
    document.getElementById('streak-days').textContent = `${streakDays} 🔥`;
};

const renderAdvice = (text) => {
    document.getElementById('advice-text').textContent = `"${text}"`;
};

const renderUserName = (userName) => {
    const greeting = document.getElementById('greeting');
    const input = document.getElementById('user-name');
    if (userName) {
        greeting.textContent = `Привет, ${userName}! 👋`;
        input.value = userName;
    } else {
        greeting.textContent = 'Привет, Гость!';
        input.value = '';
    }
};

const renderTheme = (theme) => {
    const btn = document.getElementById('theme-toggle');
    if (theme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        btn.textContent = '☀️';
    } else {
        document.documentElement.removeAttribute('data-theme');
        btn.textContent = '🌙';
    }
};

const renderButtonLoading = (button, isLoading, originalText) => {
    if (isLoading) {
        button.disabled = true;
        button.textContent = '⏳ Загрузка...';
    } else {
        button.disabled = false;
        button.textContent = originalText;
    }
};

export { renderWorkouts, renderStatistics, renderAdvice, renderUserName, renderTheme, renderButtonLoading };