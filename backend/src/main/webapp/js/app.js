import { state, loadState, updateState } from './state.js';
import { fetchWorkoutsFromBackend } from './api.js';
import { initEventListeners, renderAll } from './events.js';

const initApp = async () => {
    console.log('🚀 Запуск FitLog...');
    loadState();
    console.log('✅ Состояние загружено');
    initEventListeners();
    console.log('✅ Обработчики событий инициализированы');
    try {
        console.log('🔄 Загрузка тренировок с бэкенда...');
        const backendWorkouts = await fetchWorkoutsFromBackend(state.userName);
        if (backendWorkouts && backendWorkouts.length > 0) {
            updateState({ workouts: backendWorkouts });
            console.log('✅ Тренировки загружены:', backendWorkouts.length);
        } else {
            console.log('ℹ️ Бэкенд вернул пустой список');
        }
    } catch (error) {
        console.warn('⚠️ Бэкенд недоступен, используем LocalStorage');
    }
    renderAll();
    console.log('🎉 FitLog готов к работе!');
};

initApp().catch((error) => {
    console.error('❌ Ошибка инициализации:', error);
});