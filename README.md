# Аптека — экзаменационный проект

Двухстраничное (регистрация/авторизация) веб-приложение с панелью управления.

## Стек
- Node.js (Express)
- HTML + Tailwind CSS (CDN)
- Firebase Authentication + Cloud Firestore

## Запуск
1. `npm install`
2. Скопируйте `.env.example` в `.env` и заполните Firebase-конфиг
3. В `public/js/firebase.js` вставьте `firebaseConfig`
4. `npm start`
5. Откройте `http://localhost:3000`

## Роли
- `user` — назначается при регистрации
- `admin` — назначается вручную в консоли Firestore (`users/{uid}` → поле `role: "admin"`)

## Авторизация
Регистрация и вход выполняются через Firebase Authentication (Email/Password).