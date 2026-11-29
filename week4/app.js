document.addEventListener("DOMContentLoaded", function () {
    const $ = id => document.getElementById(id);
    const home = document.querySelectorAll("body > header, body > main, body > aside, body > footer");
    const accounts = new Map([["admin", "1234"]]);
    let current = "home";
    function show(page) {
        current = page;
        home.forEach(el => el.hidden = page !== "home");
        $("loginPage").hidden = page !== "login";
        $("registerPage").hidden = page !== "register";
        document.body.style.overflow = page === "home" ? "" : "hidden";
        if (page === "home") {
            $("loginForm").reset();
            $("registerForm").reset();
            $("loginMessage").textContent = "";
            $("registerMessage").textContent = "";
        } else {
            $(page === "login" ? "username" : "fullName").focus();
        }
    }
    home.forEach(el => el.hidden = true);
    setTimeout(function () {
        $("splash").hidden = true;
        show("home");
    }, 2000);
    $("openLogin").addEventListener("click", e => { e.preventDefault(); show("login"); });
    $("openRegister").addEventListener("click", e => { e.preventDefault(); show("register"); });
    $("backHome").addEventListener("click", () => show("home"));
    $("backRegister").addEventListener("click", () => show("home"));
    $("loginForm").addEventListener("submit", function (e) {
        e.preventDefault();
        if (accounts.get($("username").value.trim()) === $("password").value) {
            alert("Login Successful!");
            show("home");
        } else {
            $("loginMessage").textContent = "Incorrect username or password.";
        }
    });
    $("registerForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const username = $("regUsername").value.trim();
        const password = $("regPassword").value;
        if (!username || !$("fullName").value.trim()) {
            $("registerMessage").textContent = "Please enter your name and username.";
        } else if (password !== $("confirmPassword").value) {
            $("registerMessage").textContent = "Passwords do not match.";
        } else if (accounts.has(username)) {
            $("registerMessage").textContent = "Username already exists.";
        } else {
            accounts.set(username, password);
            $("registerForm").reset();
            $("registerMessage").textContent = "";
            alert("Registration successful! You can now log in.");
            show("login");
            $("username").value = username;
        }
    });
});
