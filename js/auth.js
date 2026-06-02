// ============================================================
// auth.js — Sistema de autenticación con localStorage
// ============================================================
const AUTH_KEY   = 'tamsac_users';
const SESSION_KEY = 'tamsac_session';

function initDB() {
    if (!localStorage.getItem(AUTH_KEY)) {
        localStorage.setItem(AUTH_KEY, JSON.stringify([]));
    }
}

function getUsers() {
    initDB();
    return JSON.parse(localStorage.getItem(AUTH_KEY));
}

function registerUser(data) {
    const users = getUsers();
    const exists = users.find(u => u.email === data.email || u.ruc === data.ruc);
    if (exists) return { ok: false, msg: 'El correo o RUC ya está registrado.' };
    data.id = Date.now();
    data.createdAt = new Date().toISOString();
    data.orders = [];
    data.favorites = [];
    users.push(data);
    localStorage.setItem(AUTH_KEY, JSON.stringify(users));
    return { ok: true, msg: 'Registro exitoso.' };
}

function loginUser(emailOrRuc, password) {
    const users = getUsers();
    const user = users.find(u =>
        (u.email === emailOrRuc || u.ruc === emailOrRuc) && u.password === password
    );
    if (!user) return { ok: false, msg: 'Credenciales incorrectas.' };
    const session = { id: user.id, name: user.name, email: user.email, ruc: user.ruc };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return { ok: true, user: session };
}

function logoutUser() {
    sessionStorage.removeItem(SESSION_KEY);
    const inHtml = window.location.pathname.includes('/html/');
    window.location.href = (inHtml ? '../' : '') + 'html/registro.html';
}

function getSession() {
    const s = sessionStorage.getItem(SESSION_KEY);
    return s ? JSON.parse(s) : null;
}

function requireLogin() {
    if (!getSession()) {
        const inHtml = window.location.pathname.includes('/html/');
        window.location.href = (inHtml ? '../' : '') + 'html/registro.html?redirect=' + encodeURIComponent(window.location.href);
    }
}

function updateNavbar() {
    const session = getSession();
    document.querySelectorAll('.nav-login-link').forEach(el => el.style.display = session ? 'none' : '');
    document.querySelectorAll('.nav-user-menu').forEach(el => el.style.display = session ? '' : 'none');
    document.querySelectorAll('.nav-user-name').forEach(el => el.textContent = session ? session.name.split(' ')[0] : '');
}

document.addEventListener('DOMContentLoaded', updateNavbar);
