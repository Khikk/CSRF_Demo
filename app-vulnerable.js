/**
 * app-vulnerable.js
 * ⚠️  ЧАСТЬ 1 — УЯЗВИМОЕ приложение (CSRF)
 * Нет проверки источника запроса, нет CSRF-токенов.
 * ТОЛЬКО для учебных целей!
 */

const express      = require('express');
const cookieParser = require('cookie-parser');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.set('view engine', 'ejs');
app.set('views', './views');

// "База данных" пользователя
let user = {
  id   : 1,
  name : 'Иван Петров',
  email: 'user@example.com',
};

// Главная страница
app.get('/', (req, res) => {
  res.render('profile-vulnerable', { user, message: req.query.message });
});

// ⚠️ Уязвимый обработчик — нет CSRF-защиты!
app.post('/update-email', (req, res) => {
  const newEmail = req.body.email;
  console.log(`[УЯЗВИМО] Email изменён: ${user.email} → ${newEmail}`);
  user.email = newEmail;
  res.redirect('/?message=email_updated');
});

app.listen(3000, () => {
  console.log('⚠️  Уязвимый сервер → http://localhost:3000');
  console.log('   Открой csrf-attack.html для демонстрации атаки');
});
