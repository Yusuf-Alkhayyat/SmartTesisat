// Mobil Hamburger Menü
const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuToggle && navbar) {
    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            navbar.classList.contains("active")
        );

    });
}


// Sıkça Sorulan Sorular (Accordion)
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function (question) {

    question.addEventListener("click", function () {

        const faqItem = question.closest(".faq-item");
        const isActive = faqItem.classList.contains("active");

        document.querySelectorAll(".faq-item").forEach(function (item) {

            item.classList.remove("active");

            item.querySelector(".faq-question")
                .setAttribute("aria-expanded", "false");

        });

        if (!isActive) {

            faqItem.classList.add("active");

            question.setAttribute("aria-expanded", "true");

        }

    });

});

// İletişim Formu
const contactForm = document.querySelector("#contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("Form kontrolü başarılı. Mesaj gönderimi henüz aktif değil.");

    });

}