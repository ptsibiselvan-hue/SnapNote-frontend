console.log("auth.js loaded");

const API = "http://localhost:8080/api/auth";

/* ================= REGISTER ================= */

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const nameInput = document.getElementById("name");
        const emailInput = document.getElementById("email");
        const passwordInput = document.getElementById("password");
        const confirmPasswordInput = document.getElementById("confirmPassword");

        if (!nameInput || !emailInput || !passwordInput || !confirmPasswordInput) {
            console.error("Register fields not found");
            return;
        }

        const name = nameInput.value;
        const email = emailInput.value;
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;

        if (password !== confirmPassword) {
            alert("Password mismatch");
            return;
        }

        try {
            const res = await fetch(`${API}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    password: password
                })
            });

            if (res.ok) {
                alert("Registration successful. Please login.");
                window.location.href = "index.html";
            } else {
                alert("Registration failed");
            }

        } catch (err) {
            console.error(err);
            alert("Cannot connect to backend");
        }
    });
}

/* ================= LOGIN ================= */

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const emailInput = document.getElementById("email");
        const passwordInput = document.getElementById("password");

        if (!emailInput || !passwordInput) {
            console.error("Login fields not found");
            return;
        }

        const email = emailInput.value;
        const password = passwordInput.value;

        try {
            const res = await fetch(`${API}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            if (!res.ok) {
                alert("Invalid credentials");
                return;
            }

            const data = await res.json();

            localStorage.setItem("token", data.token);
            localStorage.setItem("userId", data.userId);
            localStorage.setItem("username", data.username);

            window.location.href = "notes.html";

        } catch (err) {
            console.error(err);
            alert("Cannot connect to backend");
        }
    });
}
