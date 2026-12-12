console.log("script.js подключён");

/* ---------- поиск элементов ---------- */

const moreBtn = document.querySelector("#more-btn");
const aboutMore = document.querySelector("#about-more");
const burger = document.querySelector("#burger");
const nav = document.querySelector("#nav");
const form = document.querySelector("#contact-form");
const message = document.querySelector("#message");
const counter = document.querySelector("#counter");
const success = document.querySelector("#form-success");
const faqList = document.querySelector("#faq-list");
const modal = document.querySelector("#modal");
const openModalBtn = document.querySelector("#open-modal");
const closeModalBtn = document.querySelector("#close-modal");
const toTopBtn = document.querySelector("#to-top");

/* ---------- задание 1: реакция на кнопку ---------- */

moreBtn.addEventListener("click", () => {
    const isHidden = aboutMore.hidden;
    aboutMore.hidden = !isHidden;
    moreBtn.textContent = isHidden ? "Скрыть" : "Показать больше";
});

/* ---------- задание 2: меню-бургер ---------- */

burger.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(isOpen));
});

/* ---------- задание 3: правила проверки полей ---------- */

const rules = {
    name(value) {
        const v = value.trim();
        if (v === "") return "Введите имя";
        if (v.length < 2) return "Имя — не короче 2 символов";
        return "";
    },
    email(value) {
        const v = value.trim();
        if (v === "") return "Введите e-mail";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Проверьте формат: name@example.ru";
        return "";
    },
    phone(value) {
        if (value.trim() === "") return "Введите телефон";
        const digits = value.replace(/\D/g, "");
        if (digits.length !== 11) return "Номер должен содержать 11 цифр";
        return "";
    },
    message(value) {
        if (value.trim().length < 10) return "Опишите вопрос: не меньше 10 символов";
        return "";
    },
    consent(value, field) {
        if (!field.checked) return "Нужно согласие на обработку данных";
        return "";
    },
};

/* ---------- задание 4: показ ошибки рядом с полем ---------- */

function validateField(field) {
    const error = rules[field.name](field.value, field);
    document.querySelector(`#${field.name}-error`).textContent = error;
    field.classList.toggle("invalid", error !== "");
    return error === "";
}

/* ---------- задание 5: отправка формы ---------- */

form.addEventListener("submit", (event) => {
    event.preventDefault(); // страница не перезагружается
    success.hidden = true;

    let firstInvalid = null;
    for (const name of Object.keys(rules)) {
        const field = form.elements[name];
        if (!validateField(field) && !firstInvalid) firstInvalid = field;
    }

    if (firstInvalid) {
        firstInvalid.focus();
        return;
    }

    success.hidden = false;
    form.reset();
    counter.textContent = "0";
});

/* ---------- задание 6: счётчик символов ---------- */

message.addEventListener("input", () => {
    counter.textContent = message.value.length;
});

/* ---------- задание 10: проверка при вводе ---------- */

form.addEventListener("input", (event) => {
    const field = event.target;
    if (field.classList.contains("invalid")) validateField(field);
});

form.addEventListener("focusout", (event) => {
    const field = event.target;
    if (field.name in rules && field.value !== "") validateField(field);
});

/* ---------- задание 7: аккордеон (делегирование) ---------- */

faqList.addEventListener("click", (event) => {
    const question = event.target.closest(".faq-question");
    if (!question) return; // щелчок мимо вопроса
    question.closest(".faq-item").classList.toggle("open");
});

/* ---------- задание 8: модальное окно ---------- */

function openModal() {
    modal.hidden = false;
}

function closeModal() {
    modal.hidden = true;
}

openModalBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal(); // фон, а не окно
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
});

/* ---------- задание 9: кнопка «Наверх» ---------- */

window.addEventListener("scroll", () => {
    toTopBtn.hidden = window.scrollY <= 400;
});

toTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
