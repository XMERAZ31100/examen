const USERS_KEY = 'system_users';
const CURRENT_USER_KEY = 'current_user';

async function initializeUsers() {
  const existingUsers = localStorage.getItem(USERS_KEY);
  if (!existingUsers) {
    const defaultUsers = [
      { id: '1', email: 'super@test.com', password: 'super123', role: 'superuser', name: 'Super Usuario 1', version: '1.0' },
      { id: '2', email: 'super2@test.com', password: 'super123', role: 'superuser', name: 'Super Usuario 2', version: '1.0' },
      { id: '3', email: 'admin@test.com', password: 'admin123', role: 'admin', name: 'Administrador 1', version: '1.0' },
      { id: '4', email: 'admin2@test.com', password: 'admin123', role: 'admin', name: 'Administrador 2', version: '1.0' },
      { id: '5', email: 'user@test.com', password: 'user123', role: 'user', name: 'Usuario 1', version: '1.0' },
      { id: '6', email: 'user2@test.com', password: 'user123', role: 'user', name: 'Usuario 2', version: '1.0' }
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
  }
}

initializeUsers();

async function loginUser(email, password) {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    const userSession = { ...user };
    delete userSession.password;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userSession));
    return { success: true, user: userSession };
  }
  
  return { success: false, error: 'Credenciales incorrectas' };
}

function getCurrentUser() {
  const userStr = localStorage.getItem(CURRENT_USER_KEY);
  return userStr ? JSON.parse(userStr) : null;
}

function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
  window.location.href = 'index.html';
}

function checkAuth() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = 'index.html';
    return null;
  }
  return user;
}