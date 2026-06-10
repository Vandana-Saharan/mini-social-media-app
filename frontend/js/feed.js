
const token = localStorage.getItem("token");
const storedUser = localStorage.getItem("user");

let currentUser = null;

try {
  currentUser = storedUser ? JSON.parse(storedUser) : null;
} catch (error) {
  console.error("Failed to read user data:", error);
}

if (!token) {
  window.location.href = "./login.html";
}

const POSTS_API =
  "https://mini-social-media-app-3zb3.onrender.com/api/posts";
const COMMENTS_API =
  "https://mini-social-media-app-3zb3.onrender.com/api/comments";

const logoutButton = document.getElementById("logoutButton");
const postsContainer = document.getElementById("postsContainer");
const createPostForm = document.getElementById("createPostForm");
const postContent = document.getElementById("postContent");
const postImage = document.getElementById("postImage");
const postMessage = document.getElementById("postMessage");

// Logout
logoutButton.addEventListener("click", () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  window.location.href = "./login.html";
});

// Load all posts
const loadPosts = async () => {
  postsContainer.innerHTML = "<p>Loading posts...</p>";

  try {
    const response = await fetch(POSTS_API);
    const data = await response.json();

    if (!response.ok) {
      postsContainer.innerHTML = `
        <p>${data.message || "Failed to load posts."}</p>
      `;
      return;
    }

    if (!data.posts || data.posts.length === 0) {
      postsContainer.innerHTML = "<p>No posts available.</p>";
      return;
    }

    postsContainer.innerHTML = data.posts
      .map(
        (post) => `
          <article class="post-card">
            <div class="post-user">
              <h3>${post.user?.name || "Unknown User"}</h3>
            </div>

            <p>${post.content}</p>

            ${
              post.image
                ? `
                  <img
                    src="${post.image}"
                    alt="Post image"
                    class="post-image"
                  />
                `
                : ""
            }

            <div class="post-actions">
              <button
                type="button"
                onclick="toggleLike('${post._id}')"
              >
                Like / Unlike
              </button>

              <span>${post.likes?.length || 0} likes</span>
            </div>

            <div class="comments-section">
              <form onsubmit="addComment(event, '${post._id}')">
                <input
                  type="text"
                  id="comment-${post._id}"
                  placeholder="Write a comment"
                  required
                />

                <button type="submit">Comment</button>
              </form>

              <div id="comments-${post._id}">
                <p>Loading comments...</p>
              </div>
            </div>
          </article>
        `
      )
      .join("");

    data.posts.forEach((post) => {
      loadComments(post._id);
    });
  } catch (error) {
    console.error("Load posts error:", error);

    postsContainer.innerHTML =
      "<p>Unable to connect to the backend.</p>";
  }
};

// Create a new post
createPostForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const content = postContent.value.trim();
  const image = postImage.value.trim();

  if (!content) {
    postMessage.textContent = "Post content is required.";
    return;
  }

  postMessage.textContent = "Creating post...";

  try {
    const response = await fetch(POSTS_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        content,
        image,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      postMessage.textContent =
        data.message || "Failed to create post.";
      return;
    }

    postMessage.textContent = "Post created successfully.";
    createPostForm.reset();

    await loadPosts();
  } catch (error) {
    console.error("Create post error:", error);

    postMessage.textContent =
      "Unable to connect to the backend.";
  }
});

// Like or unlike a post
const toggleLike = async (postId) => {
  try {
    const response = await fetch(`${POSTS_API}/${postId}/like`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Failed to update like.");
      return;
    }

    await loadPosts();
  } catch (error) {
    console.error("Like error:", error);
    alert("Unable to connect to the backend.");
  }
};

// Load comments for one post
const loadComments = async (postId) => {
  const commentsContainer = document.getElementById(
    `comments-${postId}`
  );

  if (!commentsContainer) {
    return;
  }

  try {
    const response = await fetch(`${COMMENTS_API}/${postId}`);
    const data = await response.json();

    if (!response.ok) {
      commentsContainer.innerHTML = `
        <p>${data.message || "Failed to load comments."}</p>
      `;
      return;
    }

    if (!data.comments || data.comments.length === 0) {
      commentsContainer.innerHTML = "<p>No comments yet.</p>";
      return;
    }

    commentsContainer.innerHTML = data.comments
      .map((comment) => {
        const commentUserId =
          typeof comment.user === "object"
            ? comment.user?._id
            : comment.user;

        const isCommentOwner =
          currentUser &&
          String(commentUserId) === String(currentUser.id);

        const encodedCommentText = encodeURIComponent(
          comment.text
        );

        return `
          <div class="comment">
            <strong>
              ${comment.user?.name || "Unknown User"}
            </strong>

            <p>${comment.text}</p>

            ${
              isCommentOwner
                ? `
                  <div class="comment-actions">
                    <button
                      type="button"
                      onclick="editComment(
                        '${comment._id}',
                        '${postId}',
                        '${encodedCommentText}'
                      )"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onclick="deleteComment(
                        '${comment._id}',
                        '${postId}'
                      )"
                    >
                      Delete
                    </button>
                  </div>
                `
                : ""
            }
          </div>
        `;
      })
      .join("");
  } catch (error) {
    console.error("Load comments error:", error);

    commentsContainer.innerHTML =
      "<p>Unable to load comments.</p>";
  }
};

// Add a comment
const addComment = async (event, postId) => {
  event.preventDefault();

  const commentInput = document.getElementById(
    `comment-${postId}`
  );

  const text = commentInput.value.trim();

  if (!text) {
    return;
  }

  try {
    const response = await fetch(`${COMMENTS_API}/${postId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        text,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Failed to add comment.");
      return;
    }

    commentInput.value = "";

    await loadComments(postId);
  } catch (error) {
    console.error("Add comment error:", error);
    alert("Unable to connect to the backend.");
  }
};

// Edit a comment
const editComment = async (
  commentId,
  postId,
  encodedCurrentText
) => {
  const currentText = decodeURIComponent(encodedCurrentText);

  const updatedText = prompt(
    "Update your comment:",
    currentText
  );

  if (updatedText === null) {
    return;
  }

  const trimmedText = updatedText.trim();

  if (!trimmedText) {
    alert("Comment cannot be empty.");
    return;
  }

  try {
    const response = await fetch(
      `${COMMENTS_API}/${commentId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          text: trimmedText,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Failed to update comment.");
      return;
    }

    await loadComments(postId);
  } catch (error) {
    console.error("Update comment error:", error);
    alert("Unable to connect to the backend.");
  }
};

// Delete a comment
const deleteComment = async (commentId, postId) => {
  const confirmed = confirm(
    "Are you sure you want to delete this comment?"
  );

  if (!confirmed) {
    return;
  }

  try {
    const response = await fetch(
      `${COMMENTS_API}/${commentId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Failed to delete comment.");
      return;
    }

    await loadComments(postId);
  } catch (error) {
    console.error("Delete comment error:", error);
    alert("Unable to connect to the backend.");
  }
};

loadPosts();

