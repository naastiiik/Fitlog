import { state, updateState } from './state.js';
import {
    fetchWorkoutsFromBackend,
    addWorkoutToBackend,
    deleteWorkoutFromBackend,
    fetchDailyAdvice
} from './api.js';
import {
    renderWorkouts,
    renderStatistics,
    renderAdvice,
    renderUserName,
    renderTheme,
    renderButtonLoading
} from './render.js';

const renderAll = () => {
    renderWorkouts(state.workouts, state.searchQuery);
    renderStatistics(state.workouts);
    renderAdvice(state.dailyAdvice);
    renderUserName(state.userName);
    renderTheme(state.theme);
};

const handleWorkoutFormSubmit = async (event) => {
    event.preventDefault();
    const titleInput = document.getElementById('workout-title');
    const submitButton = event.target.querySelector('button[type="submit"]');
    const title = titleInput.value.trim();
    if (!title) return;

    renderButtonLoading(submitButton, true, 'Добавить');
    try {
        const newWorkout = {
            title: title,
            date: new Date().toLocaleDateString('ru-RU'),
            userName: state.userName
        };
        const created = await addWorkoutToBackend(newWorkout);
        state.workouts.unshift(created);
        updateState({ workouts: state.workouts });
        titleInput.value = '';
        renderAll();
    } catch (error) {
        console.warn('Бэкенд недоступен, добавляем локально');
        const localWorkout = {
            id: Date.now(),
            title: title,
            date: new Date().toLocaleDateString('ru-RU'),
            userName: state.userName
        };
        state.workouts.unshift(localWorkout);
        updateState({ workouts: state.workouts });
        titleInput.value = '';
        renderAll();
    } finally {
        renderButtonLoading(submitButton, false, 'Добавить');
    }
};

const handleWorkoutsListClick = async (event) => {
    const deleteButton = event.target.closest('.delete-btn');
    if (!deleteButton) return;
    const workoutId = Number(deleteButton.dataset.id);
    try {
        await deleteWorkoutFromBackend(workoutId);
    } catch (error) {
        console.warn('Бэкенд недоступен, удаляем локально');
    }
    state.workouts = state.workouts.filter(w => w.id !== workoutId);
    updateState({ workouts: state.workouts });
    renderAll();
};

const handleSearchInput = (event) => {
    updateState({ searchQuery: event.target.value });
    renderWorkouts(state.workouts, state.searchQuery);
};

const handleGetAdviceClick = async (event) => {
    const button = event.target;
    renderButtonLoading(button, true, 'Получить совет ✨');
    try {
        const advice = await fetchDailyAdvice();
        updateState({ dailyAdvice: advice });
        renderAdvice(state.dailyAdvice);
    } catch (error) {
        updateState({ dailyAdvice: 'Не удалось загрузить совет. Попробуйте позже.' });
        renderAdvice(state.dailyAdvice);
    } finally {
        renderButtonLoading(button, false, 'Получить совет ✨');
    }
};

const handleThemeToggleClick = () => {
    const newTheme = state.theme === 'dark' ? 'light' : 'dark';
    updateState({ theme: newTheme });
    renderTheme(state.theme);
};

const handleSaveNameClick = async () => {
    const nameInput = document.getElementById('user-name');
    const userName = nameInput.value.trim();
    if (!userName) return;

    updateState({ userName: userName });
    renderUserName(state.userName);

    try {
        const backendWorkouts = await fetchWorkoutsFromBackend(userName);
        updateState({ workouts: backendWorkouts || [] });
    } catch (error) {
        console.warn('Бэкенд недоступен при смене имени');
    }
    renderAll();
};

const handleNameInputKeydown = (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        handleSaveNameClick();
    }
};

const initEventListeners = () => {
    document.getElementById('workout-form').addEventListener('submit', handleWorkoutFormSubmit);
    document.getElementById('workouts-list').addEventListener('click', handleWorkoutsListClick);
    document.getElementById('search-input').addEventListener('input', handleSearchInput);
    document.getElementById('get-advice-btn').addEventListener('click', handleGetAdviceClick);
    document.getElementById('theme-toggle').addEventListener('click', handleThemeToggleClick);
    document.getElementById('save-name-btn').addEventListener('click', handleSaveNameClick);
    document.getElementById('user-name').addEventListener('keydown', handleNameInputKeydown);
    console.log('✅ Обработчики событий инициализированы');
};

export { initEventListeners, renderAll };