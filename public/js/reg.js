import { db } from "./firebase.js";
import { ref, push, get, set } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";
import { hashPassword } from "./hash.js";

const form = document.getElementById("authForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const message = document.getElementById("message");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    // Валидация
    if (name.length === 0) {
        message.textContent = "Пустое имя";
        return;
    }

    if (password.length < 6) {
        message.textContent = "Минимальная длина пароля 6 символов";
        return;
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
        message.textContent = "Некорректный email";
        return;
    }

    // Проверка, существует ли уже такой email
    const usersRef = ref(db, "users");
    const snapshot = await get(usersRef);

    let foundKey = null;
    snapshot.forEach(child => {
        if (child.val().email === email) {
            foundKey = child.key;
        }
    });

    if (foundKey) {
        message.textContent = "Пользователь с таким email уже существует";
        return;
    }

    // Хешируем пароль
    const passwordHash = await hashPassword(password);

    // Создаём нового пользователя
    const newUserRef = push(usersRef);
    await set(newUserRef, {
        name: name,
        email: email,
        password: passwordHash,
        createdAt: Date.now()
    });

    // Сохраняем id в localStorage
    localStorage.setItem("userId", newUserRef.key);

    // 🔹 Переход в админ-панель
    window.location.href = "admin.html";
});
