import { db } from "./firebase.js";
import { ref, push, get, set, child, remove } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";

/* ----------------------- АВТОМОБИЛИ ----------------------- */
const brandInput = document.getElementById("brand");
const modelInput = document.getElementById("model");
const priceInput = document.getElementById("price");
const addCarBtn = document.getElementById("addCarBtn");
const carList = document.getElementById("carList");
const carMessage = document.getElementById("carMessage");

const carsRef = ref(db, "cars");

addCarBtn.addEventListener("click", async () => {
    const brand = brandInput.value.trim();
    const model = modelInput.value.trim();
    const price = priceInput.value.trim();
    if (!brand || !model || !price) { carMessage.textContent = "Заполните все поля"; return; }
    const newCarRef = push(carsRef);
    await set(newCarRef, { brand, model, price: Number(price), createdAt: Date.now() });
    carMessage.textContent = "Автомобиль добавлен!";
    brandInput.value = modelInput.value = priceInput.value = "";
    loadCars();
});

async function loadCars() {
    carList.innerHTML = "";
    const snapshot = await get(carsRef);
    snapshot.forEach(child => {
        const car = child.val();
        const li = document.createElement("li");
        li.textContent = `${car.brand} ${car.model} — ${car.price} ₽`;
        carList.appendChild(li);
    });
}

/* ----------------------- КЛИЕНТЫ ----------------------- */
const clientNameInput = document.getElementById("clientName");
const clientPhoneInput = document.getElementById("clientPhone");
const addClientBtn = document.getElementById("addClientBtn");
const clientList = document.getElementById("clientList");
const clientMessage = document.getElementById("clientMessage");

const clientsRef = ref(db, "clients");

addClientBtn.addEventListener("click", async () => {
    const name = clientNameInput.value.trim();
    const phone = clientPhoneInput.value.trim();
    if (!name || !phone) { clientMessage.textContent = "Заполните все поля"; return; }
    const newClientRef = push(clientsRef);
    await set(newClientRef, { name, phone, createdAt: Date.now() });
    clientMessage.textContent = "Клиент добавлен!";
    clientNameInput.value = clientPhoneInput.value = "";
    loadClients();
});

async function loadClients() {
    clientList.innerHTML = "";
    const snapshot = await get(clientsRef);
    snapshot.forEach(child => {
        const client = child.val();
        const li = document.createElement("li");
        li.textContent = `${client.name} — ${client.phone}`;
        clientList.appendChild(li);
    });
}

/* ----------------------- СОТРУДНИКИ ----------------------- */
const staffNameInput = document.getElementById("staffName");
const staffRoleInput = document.getElementById("staffRole");
const addStaffBtn = document.getElementById("addStaffBtn");
const staffList = document.getElementById("staffList");
const staffMessage = document.getElementById("staffMessage");

const staffRef = ref(db, "staff");

addStaffBtn.addEventListener("click", async () => {
    const name = staffNameInput.value.trim();
    const role = staffRoleInput.value.trim();
    if (!name || !role) { staffMessage.textContent = "Заполните все поля"; return; }
    const newStaffRef = push(staffRef);
    await set(newStaffRef, { name, role, createdAt: Date.now() });
    staffMessage.textContent = "Сотрудник добавлен!";
    staffNameInput.value = staffRoleInput.value = "";
    loadStaff();
});

async function loadStaff() {
    staffList.innerHTML = "";
    const snapshot = await get(staffRef);
    snapshot.forEach(child => {
        const staff = child.val();
        const li = document.createElement("li");
        li.textContent = `${staff.name} — ${staff.role}`;
        staffList.appendChild(li);
    });
}

/* ----------------------- ДОГОВОРЫ АРЕНДЫ ----------------------- */
const rentalCarInput = document.getElementById("rentalCar");
const rentalClientInput = document.getElementById("rentalClient");
const rentalDateInput = document.getElementById("rentalDate");
const addRentalBtn = document.getElementById("addRentalBtn");
const rentalList = document.getElementById("rentalList");
const rentalMessage = document.getElementById("rentalMessage");

const rentalsRef = ref(db, "rentals");

addRentalBtn.addEventListener("click", async () => {
    const car = rentalCarInput.value.trim();
    const client = rentalClientInput.value.trim();
    const date = rentalDateInput.value;
    if (!car || !client || !date) { rentalMessage.textContent = "Заполните все поля"; return; }
    const newRentalRef = push(rentalsRef);
    await set(newRentalRef, { car, client, date, createdAt: Date.now() });
    rentalMessage.textContent = "Договор добавлен!";
    rentalCarInput.value = rentalClientInput.value = rentalDateInput.value = "";
    loadRentals();
});

async function loadRentals() {
    rentalList.innerHTML = "";
    const snapshot = await get(rentalsRef);
    snapshot.forEach(child => {
        const rental = child.val();
        const li = document.createElement("li");
        li.textContent = `${rental.car} — ${rental.client} — ${rental.date}`;
        rentalList.appendChild(li);
    });
}

/* ----------------------- Загрузка всех данных при старте ----------------------- */
loadCars();
loadClients();
loadStaff();
loadRentals();
