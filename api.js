
const API_URL = 'https://jsonplaceholder.typicode.com/users';

export async function getUsers() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`Помилка HTTP: ${response.status}`);
        }

        const users = await response.json();

        if (!Array.isArray(users)) {
            throw new Error('Отримані дані не є масивом');
        }

        return users;

    } catch (error) {
        console.error('Помилка завантаження:', error);
        throw error;
    }
}
