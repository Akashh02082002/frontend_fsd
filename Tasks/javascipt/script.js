
// ================= REGISTER =================

let registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(e) {

        e.preventDefault();

        let name = document.getElementById("regName").value.trim();
        let password = document.getElementById("regPassword").value;
        let confirmPassword = document.getElementById("confirmPassword").value;

        let result = document.getElementById("registerResult");

        if (password !== confirmPassword) {
            result.innerHTML = "Passwords do not match";
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        let existingUser = users.find(function(user) {
            return user.name.toLowerCase() === name.toLowerCase();
        });

        if (existingUser) {
            result.innerHTML = "Username already exists";
            return;
        }

        let newUser = {
            name: name,
            password: password
        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration Successful!");

        window.location.href = "login.html";

    });

}


// ================= LOGIN =================

let loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(e) {

        e.preventDefault();

        let name = document.getElementById("loginName").value.trim();
        let password = document.getElementById("loginPassword").value;

        let result = document.getElementById("loginResult");

        let users = JSON.parse(localStorage.getItem("users")) || [];

        let user = users.find(function(u) {
            return u.name.toLowerCase() === name.toLowerCase()
                && u.password === password;
        });

        if (user) {

            sessionStorage.setItem("currentUser", JSON.stringify(user));

            window.location.href = "dashborad.html";

        } else {

            result.innerHTML = "Invalid username or password";

        }

    });

}


// ================= DASHBOARD =================

let welcome = document.getElementById("welcome");

if (welcome) {

    let user = JSON.parse(sessionStorage.getItem("currentUser"));

    if (!user) {

        window.location.href = "login.html";

    } else {

        welcome.innerHTML = "Hi, " + user.name;

    }

}


// ================= LOGOUT =================

let logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function() {

        sessionStorage.removeItem("currentUser");

        window.location.href = "login.html";

    });

}
