import { auth, db } from "./firebase.js";
import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    updateDoc,
    getDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const denied = document.getElementById("access-denied");
const content = document.getElementById("admin-content");

onAuthStateChanged(auth, async (user) => {
    if (!user) {
        window.location.href = "/login.html";
        return;
    }

    const userDoc = await getDoc(doc(db, "users", user.uid));
    const role = userDoc.exists() ? userDoc.data().role : "user";

    if (role !== "admin") {
        denied.classList.remove("hidden");
        denied.textContent = "Нет доступа";
        content.classList.add("hidden");
        return;
    }

    content.classList.remove("hidden");
    loadDrugs();
});

document.getElementById("logout-btn").addEventListener("click", () => {
    signOut(auth).then(() => window.location.href = "/login.html");
});

const form = document.getElementById("drug-form");
const msg = document.getElementById("form-msg");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("drug-name").value.trim();
    const manufacturer = document.getElementById("drug-manufacturer").value.trim();
    const price = parseFloat(document.getElementById("drug-price").value);
    const expiry = document.getElementById("drug-expiry").value;

    try {
        await addDoc(collection(db, "drugs"), { name, manufacturer, price, expiry });
        form.reset();
        loadDrugs();
    } catch (err) {
        msg.textContent = "Ошибка: " + err.message;
    }
});

async function loadDrugs() {
    const tbody = document.getElementById("drugs-table");
    tbody.innerHTML = "";

    const snap = await getDocs(collection(db, "drugs"));
    snap.forEach((d) => {
        const drug = d.data();
        const tr = document.createElement("tr");
        tr.className = "border-b";
        tr.innerHTML = `
            <td class="py-2">${drug.name}</td>
            <td class="py-2">${drug.manufacturer}</td>
            <td class="py-2">${drug.price}</td>
            <td class="py-2">${drug.expiry}</td>
            <td class="py-2 space-x-2">
                <button data-id="${d.id}" class="edit-btn text-blue-600 hover:underline">Изменить</button>
                <button data-id="${d.id}" class="delete-btn text-red-600 hover:underline">Удалить</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    tbody.querySelectorAll(".delete-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
            await deleteDoc(doc(db, "drugs", btn.dataset.id));
            loadDrugs();
        });
    });

    tbody.querySelectorAll(".edit-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const id = btn.dataset.id;
            const name = prompt("Новое название:");
            const manufacturer = prompt("Новый производитель:");
            const price = parseFloat(prompt("Новая цена:"));
            const expiry = prompt("Новый срок годности (YYYY-MM-DD):");

            if (name && manufacturer && !isNaN(price) && expiry) {
                await updateDoc(doc(db, "drugs", id), { name, manufacturer, price, expiry });
                loadDrugs();
            }
        });
    });
}