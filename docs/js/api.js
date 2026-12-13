const BACKEND_URL = 'api/workouts';
const ADVICE_API_URL = 'https://api.adviceslip.com/advice';

const fetchWorkoutsFromBackend = async (userName) => {
    try {
        const url = userName ? `${BACKEND_URL}?userName=${encodeURIComponent(userName)}` : BACKEND_URL;
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Ошибка сервера: ${response.status}`);
        const workouts = await response.json();
        console.log('✅ Тренировки получены:', workouts);
        return workouts;
    } catch (error) {
        console.error('❌ Ошибка получения:', error);
        throw error;
    }
};

const addWorkoutToBackend = async (workout) => {
    try {
        const response = await fetch(BACKEND_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(workout)
        });
        if (!response.ok) throw new Error(`Ошибка сервера: ${response.status}`);
        const created = await response.json();
        console.log('✅ Тренировка добавлена:', created);
        return created;
    } catch (error) {
        console.error('❌ Ошибка добавления:', error);
        throw error;
    }
};

const deleteWorkoutFromBackend = async (workoutId) => {
    try {
        const response = await fetch(`${BACKEND_URL}/${workoutId}`, { method: 'DELETE' });
        if (!response.ok) throw new Error(`Ошибка сервера: ${response.status}`);
        console.log('✅ Тренировка удалена, ID:', workoutId);
        return true;
    } catch (error) {
        console.error('❌ Ошибка удаления:', error);
        throw error;
    }
};

const fetchDailyAdvice = async () => {
    try {
        const response = await fetch(ADVICE_API_URL);
        if (!response.ok) throw new Error(`Ошибка API: ${response.status}`);
        const data = await response.json();
        return data.slip.advice;
    } catch (error) {
        console.error('❌ Ошибка совета:', error);
        throw error;
    }
};

export { fetchWorkoutsFromBackend, addWorkoutToBackend, deleteWorkoutFromBackend, fetchDailyAdvice };