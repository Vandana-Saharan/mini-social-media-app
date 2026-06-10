console.log("login.js loaded");
const API_URL =
  "https://mini-social-media-app-3zb3.onrender.com/api/auth/login";

const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", async (event) => {
    console.log("Login form submitted");
  event.preventDefault();
 
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
   
  message.textContent = "Logging in...";

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      message.textContent = data.message || "Login failed";
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    message.textContent = "Login successful";

    setTimeout(() => {
      window.location.href = "./feed.html";
    }, 800);
  } catch (error) {
    message.textContent =
      "Unable to connect to the backend. Make sure the server is running.";
  }
});
