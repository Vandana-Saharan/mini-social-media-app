const API_URL =
  "https://mini-social-media-app-3zb3.onrender.com/api/auth/register";

const registerForm = document.getElementById("registerForm");
const message = document.getElementById("message");

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const bio = document.getElementById("bio").value.trim();

  message.textContent = "Creating account...";

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
        bio,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      message.textContent = data.message || "Registration failed";
      return;
    }

    message.textContent = "Registration successful. Redirecting to login...";

    registerForm.reset();

    setTimeout(() => {
      window.location.href = "./login.html";
    }, 1000);
  } catch (error) {
    message.textContent =
      "Unable to connect to the backend. Make sure the server is running.";
  }
});
