
import { getUsers } from './api.js';

import {
    filterUsersByCity,
    sortUsersByName
} from './utils.js';

const usersList = document.getElementById('users-list');
const status = document.getElementById('status');

async function displayUsers() {
    try {
        const users = await getUsers();

        console.log('Усі користувачі:', users);

        const filteredUsers = filterUsersByCity(
            users,
            'Gwenborough'
        );

        const sortedUsers = sortUsersByName(filteredUsers);

        console.log('Користувачі з Gwenborough:');
        console.log(sortedUsers);

        usersList.innerHTML = '';

        sortedUsers.forEach(user => {
            const li = document.createElement('li');

            li.textContent = `${user.name} — ${user.email}`;

            usersList.appendChild(li);
        });

        status.textContent =
            `Знайдено користувачів: ${sortedUsers.length}`;

    } catch (error) {
        status.textContent =
            'Не вдалося завантажити користувачів.';

        console.error('Сталася помилка:', error);
    }
}

displayUsers();
