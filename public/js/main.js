import { auth } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

onAuthStateChanged(auth, (user) => {
    if (user) {
        document.getElementById("auth-links").style.display = "none";
        document.getElementById("user-info").style.display = "block";
        document.getElementById("username").textContent = user.displayName || user.email;

        document.getElementById("logout-btn").addEventListener("click", () => {
            signOut(auth);
        });
    } else {
        document.getElementById("auth-links").style.display = "block";
        document.getElementById("user-info").style.display = "none";
    }
});