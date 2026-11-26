const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value;

    const password = document.getElementById("password").value;

    const errorMessage = document.getElementById("errorMessage");

    errorMessage.textContent = "";

    try {

        const response = await fetch("http://127.0.0.1:5000/api/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username: username,
                password: password
            })

        });

        const result = await response.json();

        if (response.ok && result.success) {

            window.location.href = "congratulations.html";

        } else {

            errorMessage.textContent = result.message;

        }

    } catch (error) {

        errorMessage.textContent =
            "Unable to connect to the server. Please try again.";

        console.error(error);

    }

});