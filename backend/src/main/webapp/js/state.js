const state = {
    workouts: [],
    userName: '',
    theme: 'dark',
    searchQuery: '',
    dailyAdvice: 'Нажми кнопку, чтобы получить совет дня!'
};

const STORAGE_KEYS = {
    WORKOUTS: 'fitlog_workouts',
    USER_NAME: 'fitlog_userName',
    THEME: 'fitlog_theme'
};

const loadState = () => {
    try {
        const savedWorkouts = localStorage.getItem(STORAGE_KEYS.WORKOUTS);
        if (savedWorkouts) state.workouts = JSON.parse(savedWorkouts);
        const savedUserName = localStorage.getItem(STORAGE_KEYS.USER_NAME);
        if (savedUserName) state.userName = savedUserName;
        const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
        if (savedTheme) state.theme = savedTheme;
        console.log('✅ Состояние загружено');
    } catch (error) {
        console.error('❌ Ошибка загрузки:', error);
    }
};

const saveState = () => {
    try {
        localStorage.setItem(STORAGE_KEYS.WORKOUTS, JSON.stringify(state.workouts));
        localStorage.setItem(STORAGE_KEYS.USER_NAME, state.userName);
        localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
    } catch (error) {
        console.error('❌ Ошибка сохранения:', error);
    }
};

const updateState = (newState) => {
    Object.assign(state, newState);
    saveState();
};

export { state, loadState, saveState, updateState };