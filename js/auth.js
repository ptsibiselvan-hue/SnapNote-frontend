console.log("auth.js loaded");

// 🔥 LIVE BACKEND URL
const API = "https://snapnote-backend-xagx.onrender.com/api/auth";

/* ================= REGISTER ================= */

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const name = document.getElementById("name")?.value;
        const email = document.getElementById("email")?.value;
        const password = document.getElementById("password")?.value;
        const confirmPassword = document.getElementById("confirmPassword")?.value;

        if (!name || !email || !password || !confirmPassword) {
            alert("All fields are required");
            return;
        }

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
                    name,
                    email,
                    password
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
            alert("Cannot connect to server");
        }
    });
}


/* ================= LOGIN ================= */

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const email = document.getElementById("email")?.value;
        const password = document.getElementById("password")?.value;

        if (!email || !password) {
            alert("Enter email and password");
            return;
        }

        try {
            const res = await fetch(`${API}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });

            if (!res.ok) {
                alert("Invalid credentials");
                return;
            }

            const data = await res.json();

            // Store login info
            localStorage.setItem("token", data.token);
            localStorage.setItem("userId", data.userId);
            localStorage.setItem("username", data.username);

            window.location.href = "notes.html";

        } catch (err) {
            console.error(err);
            alert("Cannot connect to server");
        }
    });
}
