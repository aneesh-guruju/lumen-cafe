import { auth, onAuthStateChanged } from "./auth.js";

onAuthStateChanged(auth, (user) => {
  if (user) {
    window.location.href = "index.html";
  }
});
