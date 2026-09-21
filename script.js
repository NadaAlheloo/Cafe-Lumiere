let usernameEl = document.getElementById("username-el");
let loginBtn = document.getElementById("login-btn");


if (loginBtn) {

    loginBtn.addEventListener("click", function() {

        sessionStorage.setItem("username", usernameEl.value);

        window.location.href = "/main.html";

    });

}

let usernameP = document.getElementById("username");

if (usernameP) {

    let username = sessionStorage.getItem("username");

    usernameP.innerText = username;

    sessionStorage.removeItem("username");

}