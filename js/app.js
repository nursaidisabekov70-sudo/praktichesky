import { clients, vehicles, masters, orders } from "./data.js";
import { renderOrders, renderCards } from "./render.js";

const $ = s => document.querySelector(s);
const save = () => localStorage.setItem("orders", JSON.stringify(orders));

try {
    const saved = JSON.parse(localStorage.getItem("orders"));
    if (Array.isArray(saved)) orders.splice(0, orders.length, ...saved);
} catch (e) {
    console.error("Ошибка загрузки заказов", e);
}

$("#orders-list").replaceWith(renderOrders(orders, clients, vehicles, masters));
$("#clients-list").replaceWith(renderCards(clients));
$("#vehicles-list").replaceWith(renderCards(vehicles));
$("#masters-list").replaceWith(renderCards(masters));

const search = $("#order-search");
const filter = $("#status-filter");
const sortButtons = document.querySelectorAll(".sort-button");
let sortKey = "", direction = 1;

const names = { title: "Номер", client: "Клиент", vehicle: "Автомобиль", master: "Мастер", status: "Статус", price: "Стоимость", date: "Дата" };

function value(o, key) {
    const lists = { client: clients, vehicle: vehicles, master: masters };
    const ids = { client: "clientId", vehicle: "vehicleId", master: "masterId" };
    if (lists[key]) return lists[key].find(x => x.id === o[ids[key]])?.name || "";
    if (key === "price") return Number(o.price);
    if (key === "date") return new Date(o.date).getTime();
    return o[key];
}

function updateOrders() {
    let result = orders.filter(o =>
        o.title.toLowerCase().includes(search.value.toLowerCase()) &&
        (!filter.value || o.status === filter.value)
    );

    if (sortKey) result.sort((a, b) => {
        const x = value(a, sortKey), y = value(b, sortKey);
        return (typeof x === "number" ? x - y : String(x).localeCompare(String(y), "ru")) * direction;
    });

    $("#orders table tbody").replaceWith(renderOrders(result, clients, vehicles, masters));
}

[...new Set(orders.map(o => o.status))].forEach(s => filter.add(new Option(s, s)));

sortButtons.forEach(btn => btn.addEventListener("click", () => {
    direction = sortKey === btn.dataset.sort ? -direction : 1;
    sortKey = btn.dataset.sort;
    sortButtons.forEach(b => b.textContent = names[b.dataset.sort] + (b === btn ? (direction === 1 ? " ↑" : " ↓") : " ↕"));
    updateOrders();
}));

search.addEventListener("input", updateOrders);
filter.addEventListener("change", updateOrders);

$("#reset-filters").addEventListener("click", () => {
    search.value = filter.value = "";
    updateOrders();
});

const modal = $("#order-modal");
const modalBody = $("#modal-body");

$("#orders table").addEventListener("click", e => {
    const row = e.target.closest(".order-row");
    if (!row) return;

    const o = orders.find(x => x.id == row.dataset.orderId);
    if (!o) return;

    const client = clients.find(x => x.id === o.clientId);
    const vehicle = vehicles.find(x => x.id === o.vehicleId);
    const master = masters.find(x => x.id === o.masterId);

    $("#modal-title").textContent = o.title;
    modalBody.innerHTML = `
        <p>Клиент: ${client?.name || "Не указан"}</p>
        <p>Автомобиль: ${vehicle?.name || "Не указан"}</p>
        <p>Мастер: ${master?.name || "Не указан"}</p>
        <p>Статус: ${o.status}</p>
        <p>Стоимость: ${o.price} руб.</p>
        <p>Дата: ${new Date(o.date).toLocaleDateString("ru-RU")}</p>`;
    modal.style.display = "flex";
    $("#modal-close").focus();
    document.body.style.overflow = "hidden";
});

function closeModal() {
    modal.style.display = "none";
    document.body.style.overflow = "";
}

$("#modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });

const sidebar = $(".sidebar");
const menuToggle = $("#menu-toggle");
const overlay = $(".menu-overlay");

function closeMenu() {
    sidebar.classList.remove("active");
    menuToggle.classList.remove("active");
    overlay.classList.remove("active");
}
menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("active");
    menuToggle.classList.toggle("active");
    overlay.classList.toggle("active");
});

overlay.addEventListener("click", closeMenu);
sidebar.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));

const root = document.documentElement;
const theme = $("#theme-select");
const accent = $("#accent-color");
const system = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme(v) {
    root.dataset.theme = v === "system" ? (system.matches ? "dark" : "light") : v;
    theme.value = v;
    v === "system" ? localStorage.removeItem("autoservice-theme") : localStorage.setItem("autoservice-theme", v);
}

function applyAccent(color) {
    root.style.setProperty("--accent", color);
    root.style.setProperty("--accent-rgb", color.match(/[0-9a-f]{2}/gi).map(x => parseInt(x, 16)).join(", "));
    localStorage.setItem("autoservice-accent", color);
}

applyTheme(localStorage.getItem("autoservice-theme") || "system");
applyAccent(localStorage.getItem("autoservice-accent") || "#a610c4");
theme.addEventListener("change", e => applyTheme(e.target.value));
accent.addEventListener("input", e => applyAccent(e.target.value));
system.addEventListener("change", () => {
    if (!localStorage.getItem("autoservice-theme")) applyTheme("system");
});

function showToast(message, type = "success") {
    const box = $("#toast-container");
    if (!box) return;
    const toast = document.createElement("div");
    toast.className = "toast" + (type === "error" ? " error" : "");
    toast.textContent = message;
    toast.setAttribute("role", type === "error" ? "alert" : "status");
    box.append(toast);
    setTimeout(() => toast.remove(), 3000);
}

const formModal = $("#form-modal");
const form = $("#order-form");
let previousFocus;

function fillSelect(select, items) {
    select.innerHTML = "";
    items.forEach(x => select.add(new Option(x.name, x.id)));
}

fillSelect($("#form-client"), clients);
fillSelect($("#form-vehicle"), vehicles);
fillSelect($("#form-master"), masters);

function openFormModal() {
    previousFocus = document.activeElement;
    form.reset();
    formModal.style.display = "flex";
    formModal.setAttribute("aria-hidden", "false");
    $("#form-title").focus();
}

function closeFormModal() {
    formModal.style.display = "none";
    formModal.setAttribute("aria-hidden", "true");
    previousFocus?.focus();
}

$("#form-modal-close").addEventListener("click", closeFormModal);
formModal.addEventListener("click", e => { if (e.target === formModal) closeFormModal(); });

function validateForm() {
    let valid = true;
    form.querySelectorAll("input, select").forEach(field => {
        let ok = field.value.trim() !== "";
        if (field.id === "form-title") ok = field.value.trim().length >= 3;
        if (field.id === "form-price") ok = Number(field.value) > 0;

        field.classList.toggle("invalid", !ok);
        field.setAttribute("aria-invalid", String(!ok));

        const error = $("#" + field.id.replace("form-", "") + "-error");
        if (error) error.textContent = ok ? "" : "Проверьте это поле";
        if (!ok) valid = false;
    });
    return valid;
}

form.addEventListener("submit", e => {
    e.preventDefault();
    if (!validateForm()) return showToast("Заполните все поля правильно", "error");

    orders.push({
        id: Math.max(0, ...orders.map(o => Number(o.id) || 0)) + 1,
        title: $("#form-title").value,
        clientId: Number($("#form-client").value),
        vehicleId: Number($("#form-vehicle").value),
        masterId: Number($("#form-master").value),
        status: $("#form-status").value,
        price: Number($("#form-price").value),
        date: $("#form-date").value
    });

    save();
    updateOrders();
    closeFormModal();
    showToast("Заказ добавлен!");
});

const toggle = $("#dropdown-toggle");
const dropdown = $("#dropdown-menu");

function closeDropdown() {
dropdown.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
}

toggle.addEventListener("click", () => {
    dropdown.hidden = !dropdown.hidden;
    toggle.setAttribute("aria-expanded", String(!dropdown.hidden));
});

document.addEventListener("click", e => {
    if (!e.target.closest(".dropdown")) closeDropdown();
});

$("#add-order-button").addEventListener("click", () => {
    closeDropdown();
    openFormModal();
});

$("#show-help-button").addEventListener("click", () => {
    closeDropdown();
    showToast("Используйте поиск и фильтры");
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        closeModal();
        closeFormModal();
        closeMenu();
        closeDropdown();
    }
});
