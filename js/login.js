import {
  auth,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "./auth.js";

const form = document.getElementById("loginForm");

const status = document.getElementById("status");
const forgotPasswordLink = document.getElementById("forgotPasswordLink");

const resetStatus = document.getElementById("resetStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();

  const password = document.getElementById("password").value.trim();

  try {
    await signInWithEmailAndPassword(auth, email, password);

    status.innerText = "Login successful.";

    form.reset();

    window.location.href = "index.html";
  } catch (error) {
    console.error(error);

    status.innerText = "Invalid email or password.";
  }
});
forgotPasswordLink.addEventListener("click", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();

  if (!email) {
    resetStatus.innerText = "Enter your email first.";

    return;
  }

  try {
    await sendPasswordResetEmail(auth, email);

    resetStatus.innerText = "Password reset email sent.";
  } catch (error) {
    console.error(error);

    resetStatus.innerText = "Failed to send reset email.";
  }
});
