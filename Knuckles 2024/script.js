// Открытие и закрытие меню

function toggleMenu() {
    document.getElementById("menu").classList.toggle("active");
}

// Кнопка "Наверх"

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// Скрываем кнопку при загрузке

topBtn.style.display = "none";

// Анимация появления блоков

const sections = document.querySelectorAll(
    ".hero, .about, .videos, .channel"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.2
});

sections.forEach(section => {
    observer.observe(section);
});