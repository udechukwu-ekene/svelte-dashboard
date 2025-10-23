<script>
  import { onMount } from 'svelte';
  import { users, addUser, updateUser, deleteUser, searchQuery, filteredUsers, theme, toggleTheme } from './store.js';

  let showModal = false;
  let editMode = false;
  let name = '';
  let email = '';
  let role = '';
  let editingId = null;

  function openAddModal() {
    editMode = false;
    name = email = role = '';
    showModal = true;
  }

  function openEditModal(user) {
    editMode = true;
    editingId = user.id;
    name = user.name;
    email = user.email;
    role = user.role;
    showModal = true;
  }

  function saveUser() {
    if (editMode) {
      updateUser({ id: editingId, name, email, role });
    } else {
      addUser({ name, email, role });
    }
    showModal = false;
  }

  function removeUser(id) {
    if (confirm('Are you sure you want to delete this user?')) {
      deleteUser(id);
    }
  }
</script>

<style>
  main {
    padding: 2rem;
    font-family: 'Inter', sans-serif;
    transition: background 0.3s, color 0.3s;
  }

  h1 {
    font-size: 1.8rem;
    margin-bottom: 1rem;
  }

  input, select {
    padding: 0.5rem;
    border-radius: 0.3rem;
    border: 1px solid #ccc;
  }

  button {
    cursor: pointer;
    padding: 0.5rem 1rem;
    border-radius: 0.3rem;
    border: none;
    font-weight: 600;
    transition: background 0.3s;
  }

  .add-btn {
    background: #2563eb;
    color: white;
    margin-bottom: 1rem;
  }

  .delete-btn {
    background: #dc2626;
    color: white;
  }

  .edit-btn {
    background: #16a34a;
    color: white;
    margin-right: 0.5rem;
  }

  .modal {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0,0,0,0.4);
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .modal-content {
    background: var(--bg);
    color: var(--text);
    padding: 2rem;
    border-radius: 0.5rem;
    width: 300px;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 1rem;
  }

  th, td {
    padding: 0.75rem;
    border-bottom: 1px solid #ddd;
    text-align: left;
  }

  .theme-toggle {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: #111;
    color: #fff;
  }

  :global(body.light) {
    --bg: #ffffff;
    --text: #111111;
    background: var(--bg);
    color: var(--text);
  }

  :global(body.dark) {
    --bg: #111111;
    --text: #f3f3f3;
    background: var(--bg);
    color: var(--text);
  }
</style>

<main>
  <button class="theme-toggle" on:click={toggleTheme}>
    Toggle { $theme === 'light' ? 'Dark' : 'Light' } Mode
  </button>

  <h1>User Management Dashboard</h1>

  <input type="text" placeholder="Search by name or email..." bind:value={$searchQuery} />

  <button class="add-btn" on:click={openAddModal}>+ Add User</button>

  <table>
    <thead>
      <tr>
        <th>Name</th><th>Email</th><th>Role</th><th>Actions</th>
      </tr>
    </thead>
    <tbody>
      {#each $filteredUsers as user}
        <tr>
          <td>{user.name}</td>
          <td>{user.email}</td>
          <td>{user.role}</td>
          <td>
            <button class="edit-btn" on:click={() => openEditModal(user)}>Edit</button>
            <button class="delete-btn" on:click={() => removeUser(user.id)}>Delete</button>
          </td>
        </tr>
      {:else}
        <tr><td colspan="4" style="text-align:center;">No users found</td></tr>
      {/each}
    </tbody>
  </table>

  {#if showModal}
    <div class="modal">
      <div class="modal-content">
        <h3>{editMode ? 'Edit User' : 'Add User'}</h3>
        <input placeholder="Name" bind:value={name} /><br><br>
        <input placeholder="Email" bind:value={email} /><br><br>
        <select bind:value={role}>
          <option value="" disabled selected>Select Role</option>
          <option>Admin</option>
          <option>User</option>
          <option>Editor</option>
        </select><br><br>
        <button on:click={saveUser}>{editMode ? 'Update' : 'Save'}</button>
        <button on:click={() => showModal = false} style="margin-left: 1rem;">Cancel</button>
      </div>
    </div>
  {/if}
</main>
