import { writable, derived } from 'svelte/store';

// Load users from localStorage
const savedUsers = JSON.parse(localStorage.getItem('users') || '[]');
export const users = writable(savedUsers);

users.subscribe(value => {
  localStorage.setItem('users', JSON.stringify(value));
});

export const searchQuery = writable('');

export const filteredUsers = derived(
  [users, searchQuery],
  ([$users, $searchQuery]) =>
    $users.filter(
      u =>
        u.name.toLowerCase().includes($searchQuery.toLowerCase()) ||
        u.email.toLowerCase().includes($searchQuery.toLowerCase())
    )
);

export function addUser({ name, email, role }) {
  users.update(u => [...u, { id: Date.now(), name, email, role }]);
}

export function updateUser(updated) {
  users.update(u => u.map(user => (user.id === updated.id ? updated : user)));
}

export function deleteUser(id) {
  users.update(u => u.filter(user => user.id !== id));
}

// Theme (light/dark mode)
const storedTheme = localStorage.getItem('theme') || 'light';
export const theme = writable(storedTheme);

theme.subscribe(value => {
  document.body.className = value;
  localStorage.setItem('theme', value);
});

export function toggleTheme() {
  theme.update(v => (v === 'light' ? 'dark' : 'light'));
}
