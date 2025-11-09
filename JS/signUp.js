var userName = document.getElementById("userName")
var email = document.getElementById("email");
var password = document.getElementById("password");
var invalidName = document.getElementById("invalidName");
var invalidEmail = document.getElementById("invalidEmail");
var invalidPassword = document.getElementById("invalidPassword");
var signUp = document.getElementById("signUp");
var successText = document.getElementById("successText");
var emailExcistDiv = document.getElementById("emailExcistDiv")

var regexUserName = /^\w{3,15}$/;
var regexPassword = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;
var regexEmail = /^\w{3,20}@(gmail|hotmail|yahoo)\.com$/;

var usersData = [];

if (localStorage.getItem('userData')) {
    usersData = JSON.parse(localStorage.getItem('userData'))
}


function createUsers() {
    usersData = JSON.parse(localStorage.getItem("userData")) || [];

    var userData = {
        uName: userName.value,
        uEmail: email.value.trim().toLowerCase(),
        uPassword: password.value
    }

    usersData.push(userData);
    localStorage.setItem("userData", JSON.stringify(usersData));
    localStorage.setItem("currentUserName", userName.value);
    clearInputs();

}


function clearInputs() {
    userName.value = '';
    email.value = '';
    password.value = '';
}

function checkName(inputValue) {


    if (regexUserName.test(inputValue)) {
        userName.classList.add("is-valid")
        userName.classList.remove("is-invalid")
    }
    else {
        userName.classList.add("is-invalid")
        userName.classList.remove("is-valid")
    }
    openSignUp();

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
    openSignUp();
}

function checkPassword(inputValue) {

    if (regexPassword.test(inputValue)) {
        console.log("sah");
        password.classList.add("is-valid");
        password.classList.remove("is-invalid");
    }
    else {
        console.log("ghalat");
        password.classList.add("is-invalid")
        password.classList.remove("is-valid");
    }
    openSignUp();
}


function validateUserName(event) {
    event.preventDefault();
    if (!regexUserName.test(userName.value)) {
        invalidName.classList.remove("d-none");
    } else {
        invalidName.classList.add("d-none");
    }
}

function validateEmail(event) {
    event.preventDefault();
    if (!regexEmail.test(email.value)) {
        invalidEmail.classList.remove("d-none");
    } else {
        invalidEmail.classList.add("d-none");
    }
}

function validatePassword(event) {
    event.preventDefault();
    if (!regexPassword.test(password.value)) {
        invalidPassword.classList.remove("d-none");
    } else {
        invalidPassword.classList.add("d-none");
    }
}



function openSignUp() {
    if (regexUserName.test(userName.value) && regexEmail.test(email.value) && regexPassword.test(password.value)) {
        signUp.removeAttribute("disabled");
    }
    else {
        signUp.setAttribute("disabled", true)
    }
}

function showSuccessText(event) {
    event.preventDefault();
    successText.classList.remove("d-none");
    emailExsists();
}



function emailExsists() {

    var users = JSON.parse(localStorage.getItem("userData")) || []; 
    var found = false;

    for (var i = 0; i < users.length; i++) {
        if (users[i].uEmail === email.value.trim().toLowerCase()) {
            found = true;
            break;
        }
    }

    if (found) {
        emailExcistDiv.classList.remove("d-none");
        successText.classList.add("d-none");
    } else {
        emailExcistDiv.classList.add("d-none");
        successText.classList.remove("d-none");
        createUsers(); 
    }
}
