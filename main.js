const card = document.querySelector(".card"),
  navButtons = document.querySelectorAll(".card-nav button");

const selectView = (view) => {
  for (let button of navButtons) {
    button.classList.remove("active");

    if (button.classList.contains(view)) {
      button.classList.add("active");
    }
  }

  if (view === "signin") {
    card.style.setProperty("--forms", "0");
    card.style.setProperty("--hero", "0");
    card.style.setProperty("--active", "33.33%");
  } else {
    card.style.setProperty("--forms", "-100%");
    card.style.setProperty("--hero", "-100%");
    card.style.setProperty("--active", "66.66%");
  }
};

let resizeTimer;

window.addEventListener("resize", () => {
  card.classList.add("resizing");

  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => card.classList.remove("resizing"), 150);
});


// =========================
// LOGIN & SIGN UP
// (pakai "database" dari database.js / localStorage)
// =========================

document.addEventListener("DOMContentLoaded", () => {
  const signInForm = document.getElementById("signin");
  const signUpForm = document.getElementById("signup");

  if (signInForm) {
    signInForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const username = signInForm.querySelector('[name="username"]').value.trim();
      const password = signInForm.querySelector('[name="password"]').value;

      const user = findUser(username, password);

      if (user) {
        localStorage.setItem("loginbintang_session", username);
        window.location.href = "welcome.html";
      } else {
        alert("Username atau password salah.");
      }
    });
  }

  if (signUpForm) {
    signUpForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const username = signUpForm.querySelector('[name="username"]').value.trim();
      const password = signUpForm.querySelector('[name="password"]').value;

      if (!username || !password) {
        alert("Username dan password wajib diisi.");
        return;
      }

      if (isUsernameTaken(username)) {
        alert("Username sudah digunakan.");
        return;
      }

      addUser(username, password);

      alert("Akun berhasil dibuat! Silakan Sign In.");
      signUpForm.reset();
      selectView("signin");
    });
  }
});
