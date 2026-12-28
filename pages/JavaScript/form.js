
let fullname = document.getElementById("ct-fName");
let email = document.getElementById("ct-email");
let subject = document.getElementById("ct-subject");
let message = document.getElementById("ct-message");

let nameError = document.getElementById("nameError");
let emailError = document.getElementById("emailError");
let subjectError = document.getElementById("subjectError");
let messageError = document.getElementById("messageError");

let formStatus = document.getElementById("formStatus");
const form = document.getElementById("ct-form");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";

    let isValid = true;

    if (fullname.value.trim().length < 10) {
        nameError.style.color = "red";
        nameError.textContent = "Enter at least 10 characters.";
        isValid = false;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value.trim())) {
        emailError.style.color = "red";
        emailError.textContent = "Enter a valid email address.";
        isValid = false;

    }

    if (subject.value.trim() === "") {
        subjectError.style.color = "red";
        subjectError.textContent = "Subject is required.";
        isValid = false;

    }

    if (message.value.trim().length < 10) {

        
        messageError.style.color = "red";
        messageError.textContent = "Enter at least 10 characters.";
        isValid = false;

    }

    if (isValid === true) {

        formStatus.style.color = "lightgreen";
        formStatus.textContent = "Validation successful! Ready to send.";

    }
    else {

        formStatus.style.color = "red";
        formStatus.textContent = "Please fill all fields correctly.";

    }
});


