const token = localStorage.getItem("token");
const storedUser = localStorage.getItem("user");

if (!token) {
  window.location.href = "./login.html";
}

const currentUser = storedUser ? JSON.parse(storedUser) : null;

const USERS_API =
  "https://mini-social-media-app-3zb3.onrender.com/api/users";

const usersContainer = document.getElementById("usersContainer");
const logoutButton = document.getElementById("logoutButton");

logoutButton.addEventListener("click", () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  window.location.href = "./login.html";
});

const loadUsers = async () => {
  try {
    const response = await fetch(USERS_API);
    const data = await response.json();

    if (!response.ok) {
      usersContainer.innerHTML = `<p>${
        data.message || "Failed to load users."
      }</p>`;
      return;
    }

    const otherUsers = data.users.filter(
      (user) => String(user._id) !== String(currentUser?.id)
    );

    if (otherUsers.length === 0) {
      usersContainer.innerHTML = "<p>No other users found.</p>";
      return;
    }

    usersContainer.innerHTML = otherUsers
      .map(
        (user) => `
          <article class="user-card">
            ${
              user.profileImage
                ? `<img
                    src="${user.profileImage}"
                    alt="${user.name}"
                    class="profile-image"
                  />`
                : ""
            }

            <h3>${user.name}</h3>
            <p>${user.bio || "No bio available."}</p>
            <p>${user.followers?.length || 0} followers</p>

            <button
              type="button"
              onclick="toggleFollow('${user._id}')"
            >
              Follow / Unfollow
            </button>
          </article>
        `
      )
      .join("");
  } catch (error) {
    console.error("Load users error:", error);

    usersContainer.innerHTML =
      "<p>Unable to connect to the backend.</p>";
  }
};
const toggleFollow = async (userId) => {
  try {
    const response = await fetch(`${USERS_API}/${userId}/follow`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Failed to update follow status.");
      return;
    }

    alert(data.message);

    await loadUsers();
  } catch (error) {
    console.error("Follow error:", error);
    alert("Unable to connect to the backend.");
  }
};
loadUsers();
