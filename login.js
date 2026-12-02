// Şifre Gösterme ve Gizleme
const passwordInput = document.querySelector("#password");
const togglePassword = document.querySelector(".toggle-password");
const passwordIcon = togglePassword.querySelector("i");

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        passwordIcon.classList.remove("fa-eye");
        passwordIcon.classList.add("fa-eye-slash");

        togglePassword.setAttribute("aria-label", "Şifreyi gizle");

    } else {

        passwordInput.type = "password";

        passwordIcon.classList.remove("fa-eye-slash");
        passwordIcon.classList.add("fa-eye");

        togglePassword.setAttribute("aria-label", "Şifreyi göster");

    }

});

// Giriş Formu Kontrolü
const loginForm = document.querySelector("#loginForm");

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    alert("Form kontrolü başarılı. Giriş sistemi henüz aktif değil.");

});