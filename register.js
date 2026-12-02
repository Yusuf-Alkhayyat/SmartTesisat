// Hesap Türü Seçimi
const roleInputs = document.querySelectorAll('input[name="role"]');
const technicianFields = document.querySelector("#technicianFields");
const specialty = document.querySelector("#specialty");
const experience = document.querySelector("#experience");
const registerSubmit = document.querySelector("#registerSubmit span");

function updateRole() {

    const selectedRole = document.querySelector(
        'input[name="role"]:checked'
    ).value;

    if (selectedRole === "technician") {

        technicianFields.classList.add("active");

        specialty.disabled = false;
        experience.disabled = false;

        specialty.required = true;
        experience.required = true;

        registerSubmit.textContent = "Başvuru Yap";

    } else {

        technicianFields.classList.remove("active");

        specialty.required = false;
        experience.required = false;

        specialty.disabled = true;
        experience.disabled = true;

        registerSubmit.textContent = "Kayıt Ol";

    }

}

roleInputs.forEach(function (input) {

    input.addEventListener("change", updateRole);

});

updateRole();

// Şifre Gösterme ve Gizleme
const togglePasswords = document.querySelectorAll(".toggle-password");

togglePasswords.forEach(function (button) {

    button.addEventListener("click", function () {

        const input = button.closest(".input-wrapper")
                            .querySelector("input");

        const icon = button.querySelector("i");

        if (input.type === "password") {

            input.type = "text";

            icon.classList.remove("fa-eye");
            icon.classList.add("fa-eye-slash");

            button.setAttribute("aria-label", "Şifreyi gizle");

        } else {

            input.type = "password";

            icon.classList.remove("fa-eye-slash");
            icon.classList.add("fa-eye");

            button.setAttribute("aria-label", "Şifreyi göster");

        }

    });

});

// Şifre Eşleştirme Kontrolü
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmPassword");
const passwordError = document.querySelector("#passwordError");

function validatePasswords() {

    if (password.value !== confirmPassword.value) {

        passwordError.textContent = "Şifreler eşleşmiyor.";

        confirmPassword.setCustomValidity("Şifreler eşleşmiyor.");

    } else {

        passwordError.textContent = "";

        confirmPassword.setCustomValidity("");

    }

}

password.addEventListener("input", validatePasswords);

confirmPassword.addEventListener("input", validatePasswords);

validatePasswords();

// Kayıt Formu Kontrolü
const registerForm = document.querySelector("#registerForm");

registerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    validatePasswords();

    if (!registerForm.reportValidity()) {
        return;
    }

    const selectedRole = document.querySelector(
        'input[name="role"]:checked'
    ).value;

    if (selectedRole === "technician") {

        alert("Form kontrolü başarılı. Usta başvuru sistemi henüz aktif değil.");

    } else {

        alert("Form kontrolü başarılı. Müşteri kayıt sistemi henüz aktif değil.");

    }

});

// URL Üzerinden Hesap Türü Seçimi
const urlParams = new URLSearchParams(window.location.search);

const requestedRole = urlParams.get("role");

if (requestedRole === "technician") {

    document.querySelector(
        'input[name="role"][value="technician"]'
    ).checked = true;

    updateRole();

}