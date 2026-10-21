/* ============================================================
   SHDB — ролевая модель демо (чистый JS, без фреймворков)

   3 роли:
     owner       — Владелец (полный доступ, админская панель)
     developer   — Разработчик (дашборд + конструктор модулей)
     member      — Участник (панель пользователя: мои модули / профиль)

   Состояние хранится в localStorage:
     shdb.role        — текущая активная роль
     shdb.lastAccess  — { role: timestamp } — «последний вход» для
                        кнопок быстрого входа на экране логина
   ============================================================ */

window.SHDB = (function () {
  'use strict';

  const LS_ROLE = 'shdb.role';
  const LS_LAST = 'shdb.lastAccess';

  const ROLES = {
    owner: {
      name: 'Elena Vasquez',
      initials: 'ЕВ',
      email: 'elena@shdb.local',
      label: 'Владелец · root',
      home: 'index.html',
    },
    developer: {
      name: 'Marcus Chen',
      initials: 'MC',
      email: 'marcus@shdb.local',
      label: 'Разработчик · dev',
      home: 'index.html',
    },
    member: {
      name: 'Alex Rivera',
      initials: 'АР',
      email: 'alex@shdb.local',
      label: 'Участник · user',
      home: 'index.html',
    },
  };

  /* ---------- состояние ---------- */

  function getRole() {
    const r = localStorage.getItem(LS_ROLE);
    return ROLES[r] ? r : null;
  }

  function setRole(role) {
    if (!ROLES[role]) return;
    localStorage.setItem(LS_ROLE, role);
    touchLastAccess(role);
  }

  function signOut() {
    localStorage.removeItem(LS_ROLE);
    location.href = 'login.html?out=1';
  }

  function getLastAccess() {
    try {
      return JSON.parse(localStorage.getItem(LS_LAST)) || {};
    } catch {
      return {};
    }
  }

  function touchLastAccess(role) {
    const map = getLastAccess();
    map[role] = Date.now();
    localStorage.setItem(LS_LAST, JSON.stringify(map));
  }

  /* ---------- применение роли к layout ---------- */

  // Обновляет чип пользователя в topbar под текущую роль.
  function applyRoleToLayout() {
    const role = getRole();
    if (!role) {
      location.replace('login.html');
      return;
    }
    const u = ROLES[role];

    const avatar = document.querySelector('.user-chip .avatar');
    if (avatar) avatar.textContent = u.initials;

    const meta = document.querySelector('.user-chip .meta');
    if (meta) meta.innerHTML = `<b>${u.name}</b><i>${u.label}</i>`;

    const chip = document.querySelector('.user-chip');
    if (chip) chip.title = `Профиль: ${u.name}`;

    // Пункт меню, скрытый для участника (демо ролевой навигации)
    const navItem = document.querySelector('[data-owner-only]');
    if (navItem) navItem.classList.toggle('hidden', role !== 'owner');
  }

  // Делегирование: любая кнопка/ссылка с data-signout выполняет выход.
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-signout]');
    if (el) {
      e.preventDefault();
      signOut();
    }
  });

  return { ROLES, getRole, setRole, signOut, getLastAccess, applyRoleToLayout };
})();

// На страницах с layout применяем роль сразу при разборе скрипта.
if (document.querySelector('.user-chip')) {
  SHDB.applyRoleToLayout();
}
