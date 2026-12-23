
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        formMessage.style.color = "red";
        formMessage.textContent = "Заполните все поля!";
        return;
    }

    if (!email.includes("@")) {
        formMessage.style.color = "red";
        formMessage.textContent = "Введите корректный Email!";
        return;
    }

    formMessage.style.color = "green";
    formMessage.textContent =
        "Сообщение отправлено, спрасибо за обратную связь!";

    form.reset();

});
