// Модуль регистрации и входа через Firebase Authentication
import { auth, db } from "./firebase.js";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const registerForm = document.getElementById("register-form");
if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("reg-email").value.trim();
        const password = document.getElementById("reg-password").value;
        const confirm = document.getElementById("reg-confirm").value;
        const msg = document.getElementById("register-msg");

        if (password !== confirm) {
            msg.textContent = "Пароли не совпадают";
            return;
        }

        try {
            const cred = await createUserWithEmailAndPassword(auth, email, password);
            await setDoc(doc(db, "users", cred.user.uid), {
                email,
                role: "user"
            });
            msg.style.color = "#059669";
            msg.textContent = "Регистрация успешна! Перенаправление...";
            setTimeout(() => window.location.href = "/login.html", 1000);
        } catch (err) {
            msg.style.color = "#dc2626";
            msg.textContent = "Ошибка: " + err.message;
        }
    });
}

const loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("login-email").value.trim();
        const password = document.getElementById("login-password").value;
        const msg = document.getElementById("login-msg");

        try {
            await signInWithEmailAndPassword(auth, email, password);
            window.location.href = "/admin.html";
        } catch (err) {
            msg.textContent = "Неверный email или пароль";
        }
    });
}