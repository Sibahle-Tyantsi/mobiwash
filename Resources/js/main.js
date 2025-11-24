
const validUsername = "admin";
const validPassword = "1234";

window.onload = () => {
    document.querySelector(".modal").style.display = "none";
};

document.getElementById("login-form")?.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("uname").value.trim();
    const password = document.getElementById("pwd").value.trim();

    if (username === validUsername && password === validPassword) {
        window.location.href = "index.html";
    } else {
        showModal("Incorrect username or password");
    }
});

function showModal(message) {
    document.getElementById("restriction").textContent = message;
    document.querySelector(".modal").style.display = "flex";
}

function dismissModal() {
    document.querySelector(".modal").style.display = "none";
}

let navOpen = false;

function toggleNav() {
    const sidebar = document.querySelector(".nav-sidebar");

    if (!navOpen) {
        sidebar.style.width = "250px";
        sidebar.querySelector("ul").style.visibility = "visible";
    } else {
        sidebar.style.width = "50px";
        sidebar.querySelector("ul").style.visibility = "hidden";
    }

    navOpen = !navOpen;
}

