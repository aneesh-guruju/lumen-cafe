import { auth, signOut, onAuthStateChanged } from "./auth.js";

const guestOnly = document.querySelectorAll(".guest-only");

const userOnly = document.querySelectorAll(".user-only");

const logoutBtn = document.getElementById("logoutBtn");

onAuthStateChanged(auth, (user) => {
  if (user) {
    guestOnly.forEach((element) => {
      element.classList.add("d-none");
    });

    userOnly.forEach((element) => {
      element.classList.remove("d-none");
    });
  } else {
    guestOnly.forEach((element) => {
      element.classList.remove("d-none");
    });

    userOnly.forEach((element) => {
      element.classList.add("d-none");
    });
  }
});

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      await signOut(auth);

      window.location.href = "index.html";
    } catch (error) {
      console.error(error);
    }
  });
}
