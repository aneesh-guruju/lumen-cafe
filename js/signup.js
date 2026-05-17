import { auth, createUserWithEmailAndPassword } from "./auth.js";

const form = document.getElementById("signupForm");

const status = document.getElementById("status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();

  const password = document.getElementById("password").value.trim();

  if (password.length < 6) {
    status.innerText = "Password must be at least 6 characters.";
    return;
  }

  try {
    await createUserWithEmailAndPassword(auth, email, password);

    status.innerText = "Account created successfully.";

    form.reset();

    window.location.href = "login.html";
  } catch (error) {
    console.error(error);

    status.innerText = error.message;
  }
});
