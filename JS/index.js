var email = document.getElementById("email");
var password = document.getElementById("password");
var login = document.getElementById("login");
var invalidEmail = document.getElementById("invalidEmail");
var invalidPassword = document.getElementById("invalidPassword");
var emailExcistDiv = document.getElementById("emailExcistDiv")
var passExcistDiv = document.getElementById("passExcistDiv")


var regexPassword = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;
var regexEmail = /^\w{3,20}@(gmail|hotmail|yahoo)\.com$/;


function clearInputs() {
    email.value = '';
    password.value = '';
}


function checkEmail(inputValue) {

    if (regexEmail.test(inputValue)) {
        console.log("sah");
        email.classList.add("is-valid");
        email.classList.remove("is-invalid")
    }
    else {
        console.log("ghalat");
        email.classList.add("is-invalid");
        email.classList.remove("is-valid");
    }
    openLogin();
}


function checkPassword(inputValue) {

    if (regexPassword.test(inputValue)) {
        password.classList.add("is-valid");
        password.classList.remove("is-invalid");
    }
    else {
        password.classList.add("is-invalid")
        password.classList.remove("is-valid");
    }
    openLogin();
}


function openLogin() {
    if (regexEmail.test(email.value) && regexPassword.test(password.value)) {
        login.removeAttribute("disabled");
    }
    else {
        login.setAttribute("disabled");
    }
}


function redirectToHomePage() {
    window.location.href = './pages/homepage.html';

}


function checkIfUserExisits() {
    var users = JSON.parse(localStorage.getItem("userData")) || [];
    var matchedUser = users.find(user =>
        user.uEmail === email.value.trim().toLowerCase() &&
        user.uPassword === password.value
    );

    if (matchedUser) {
        localStorage.setItem("currentUserName", matchedUser.uName);
        emailExcistDiv.classList.add("d-none");
        passExcistDiv.classList.add("d-none");
        redirectToHomePage();
    } else {
        emailExcistDiv.classList.remove("d-none");
        passExcistDiv.classList.remove("d-none");
    }
}



function alertInvalid(event) {

    event.preventDefault();

    if (!regexEmail.test(email.value)) {
        invalidEmail.classList.remove("d-none")
    }
    else {
        invalidEmail.classList.add("d-none")
    }
    if (!regexPassword.test(password.value)) {
        invalidPassword.classList.remove("d-none")
    }
    else {
        invalidPassword.classList.add("d-none")
    }

}
