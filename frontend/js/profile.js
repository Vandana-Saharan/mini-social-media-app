const token = localStorage.getItem("token");
const editProfileForm = document.getElementById("editProfileForm");
const editName = document.getElementById("editName");
const editBio = document.getElementById("editBio");
const editProfileImage = document.getElementById("editProfileImage");
const profileMessage = document.getElementById("profileMessage");


if (!token) {
  window.location.href = "./login.html";
}

const USERS_API =
  "https://mini-social-media-app-3zb3.onrender.com/api/users";
const POSTS_API =
  "https://mini-social-media-app-3zb3.onrender.com/api/posts";

const profileSection = document.getElementById("profileSection");
const myPostsContainer = document.getElementById("myPostsContainer");
const logoutButton = document.getElementById("logoutButton");

logoutButton.addEventListener("click", () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  window.location.href = "./login.html";
});

const loadProfile = async () => {
  try {
    const response = await fetch(`${USERS_API}/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      profileSection.innerHTML = `<p>${
        data.message || "Failed to load profile."
      }</p>`;
      return;
    }

    const user = data.user;
    editName.value = user.name || "";
editBio.value = user.bio || "";
editProfileImage.value = user.profileImage || "";

    profileSection.innerHTML = `
      <div class="profile-card">
        ${
          user.profileImage
            ? `<img
                src="${user.profileImage}"
                alt="Profile"
                class="profile-image"
              />`
            : ""
        }

        <h2>${user.name}</h2>
        <p>${user.email}</p>
        <p>${user.bio || "No bio added yet."}</p>
        <p>${user.followers.length} followers</p>
        <p>${user.following.length} following</p>
      </div>
    `;

    loadMyPosts(user._id);
  } catch (error) {
    console.error("Profile error:", error);
    profileSection.innerHTML =
      "<p>Unable to connect to the backend.</p>";
  }
};

const loadMyPosts = async (userId) => {
  try {
    const response = await fetch(`${POSTS_API}/user/${userId}`);
    const data = await response.json();

    if (!response.ok) {
      myPostsContainer.innerHTML = `<p>${
        data.message || "Failed to load posts."
      }</p>`;
      return;
    }

    if (!data.posts || data.posts.length === 0) {
      myPostsContainer.innerHTML = "<p>No posts created yet.</p>";
      return;
    }

    myPostsContainer.innerHTML = data.posts
      .map(
        (post) => `
          <article class="post-card">
            <p>${post.content}</p>

            ${
              post.image
                ? `<img
                    src="${post.image}"
                    alt="Post image"
                    class="post-image"
                  />`
                : ""
            }

            <p>${post.likes?.length || 0} likes</p>
          </article>
        `
      )
      .join("");
  } catch (error) {
    console.error("Posts error:", error);
    myPostsContainer.innerHTML =
      "<p>Unable to load posts.</p>";
  }
};
editProfileForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  profileMessage.textContent = "Updating profile...";

  try {
    const response = await fetch(`${USERS_API}/me`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: editName.value.trim(),
        bio: editBio.value.trim(),
        profileImage: editProfileImage.value.trim(),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      profileMessage.textContent =
        data.message || "Failed to update profile.";
      return;
    }

    profileMessage.textContent = "Profile updated successfully.";

    localStorage.setItem("user", JSON.stringify(data.user));

    await loadProfile();
  } catch (error) {
    console.error("Update profile error:", error);

    profileMessage.textContent =
      "Unable to connect to the backend.";
  }
});
loadProfile();
