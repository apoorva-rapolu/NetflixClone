document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     DARK MODE TOGGLE
  ========================== */
  const ball = document.querySelector(".toggle-ball");
  const items = document.querySelectorAll(
    ".container,.movie-list-title,.navbar-container,.toggle,.sidebar,.left-menu-icon"
  );

  ball.addEventListener("click", () => {
    items.forEach((item) => item.classList.toggle("active"));
    ball.classList.toggle("active");
  });

  /* =========================
     LOGIN FUNCTIONALITY
  ========================== */
  const loginModal = document.getElementById("loginModal");
  const loginBtn = document.getElementById("loginBtn");
  const loginError = document.getElementById("loginError");
  const profileText = document.querySelector(".profile-text");
  const getStartedBtn = document.querySelector(".featured-button");

  // Open login ONLY on GET STARTED
  getStartedBtn.addEventListener("click", () => {
    loginModal.style.display = "flex";
  });

  // Login validation
  loginBtn.addEventListener("click", () => {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
      loginError.innerText = "Please fill all fields";
      return;
    }

    localStorage.setItem("user", email);
    profileText.innerText = email.split("@")[0];
    loginModal.style.display = "none";
    loginError.innerText = "";
  });

  // Auto login if already logged in
  const user = localStorage.getItem("user");
  if (user) {
    profileText.innerText = user.split("@")[0];
  }

  // Logout when profile clicked
  profileText.addEventListener("click", () => {
    localStorage.removeItem("user");
    location.reload();
  });

  // Close modal when clicking outside
  loginModal.addEventListener("click", (e) => {
    if (e.target === loginModal) {
      loginModal.style.display = "none";
    }
  });

});


