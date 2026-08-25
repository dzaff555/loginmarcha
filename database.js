// "Database" untuk project statis ini — disimpan di localStorage browser,
// jadi nggak butuh PHP / MySQL / server sama sekali.
// Isi awal disamakan dengan akun contoh yang ada di database.sql lama.

const DB_KEY = "loginbintang_users";

function seedDatabase() {
  const existing = localStorage.getItem(DB_KEY);

  if (existing === null) {
    const defaultUsers = [
      { username: "bintang", password: "bintangaja" }
    ];
    localStorage.setItem(DB_KEY, JSON.stringify(defaultUsers));
  }
}

function getUsers() {
  return JSON.parse(localStorage.getItem(DB_KEY) || "[]");
}

function saveUsers(users) {
  localStorage.setItem(DB_KEY, JSON.stringify(users));
}

function findUser(username, password) {
  return getUsers().find(
    (u) => u.username === username && u.password === password
  );
}

function isUsernameTaken(username) {
  return getUsers().some((u) => u.username === username);
}

function addUser(username, password) {
  const users = getUsers();
  users.push({ username, password });
  saveUsers(users);
}

// Jalankan sekali setiap halaman dibuka, biar akun contoh selalu tersedia
seedDatabase();
