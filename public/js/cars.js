import { db } from "./firebase.js";
import { ref, get } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";

const carList = document.getElementById("carList");
const carsRef = ref(db, "cars");

async function loadCars() {
    carList.innerHTML = "";
    const snapshot = await get(carsRef);

    if (!snapshot.exists()) {
        carList.innerHTML = "<li>Автомобили отсутствуют</li>";
        return;
    }

    snapshot.forEach(child => {
        const car = child.val();
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${car.brand} ${car.model}</strong>
            Цена: ${car.price} ₽
        `;
        carList.appendChild(li);
    });
}

// Загружаем автомобили при старте
loadCars();
