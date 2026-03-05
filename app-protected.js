/**
 * app-protected.js
 * ✅  ЧАСТЬ 3 — ЗАЩИЩЁННОЕ приложение (CSRF)
 * Защита через CSRF-токены (csurf).
 * Каждая форма получает уникальный токен, который сервер проверяет.
 */

const express      = require('express');
const cookieParser = require('cookie-parser');
const csrf         = require('csurf');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.set('view engine', 'ejs');
app.set('views', './views');

// ✅ CSRF-защита: токен хранится в cookie
const csrfProtection = csrf({ cookie: true });
app.use(csrfProtection);

// Обработчик ошибок CSRF — перехватывает невалидные запросы
app.use((err, req, res, next) => {
  if (err.code === 'EBADCSRFTOKEN') {
    console.log(`[ЗАЩИТА] CSRF-атака заблокирована! IP: ${req.ip}`);
    return res.status(403).render('csrf-blocked');
  }
  next(err);
});

// "База данных" пользователя
let user = {
  id   : 1,
  name : 'Иван Петров',
  email: 'user@example.com',
};

// Главная страница — передаём csrfToken в шаблон
app.get('/', (req, res) => {
  res.render('profile-protected', {
    user,
    csrfToken: req.csrfToken(),
    message  : req.query.message,
  });
});

// ✅ Защищённый обработчик — csurf автоматически проверяет токен
app.post('/update-email', (req, res) => {
  const newEmail = req.body.email;
  console.log(`[ЗАЩИТА] Email изменён легитимно: ${user.email} → ${newEmail}`);
  user.email = newEmail;
  res.redirect('/?message=email_updated');
});

app.listen(3001, () => {
  console.log('✅  Защищённый сервер → http://localhost:3001');
  console.log('   CSRF-атаки будут заблокированы с кодом 403');
});
