var userNameElement = document.getElementById("userName");
var savedName = localStorage.getItem("currentUserName");

if (savedName) {
    userNameElement.innerHTML = `Welcome, ${savedName}!`;
} else {
    userNameElement.innerHTML = "Welcome, Guest!";
}
