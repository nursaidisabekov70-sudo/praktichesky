export function renderOrders(orders, clients, vehicles, masters) {
    const table = document.createElement("tbody");

    orders.forEach(order => {
    const row = document.createElement("tr");
     row.dataset.orderId = order.id;
    row.classList.add("order-row");

        const client = clients.find(item => item.id === order.clientId);
        const vehicle = vehicles.find(item => item.id === order.vehicleId);
        const master = masters.find(item => item.id === order.masterId);

        const values = [
            order.title,
            client.name,
            vehicle.name,
            master.name,
            order.status,
            order.price + " руб."
        ];

        const labels = [
    "Номер", "Клиент", "Автомобиль",
    "Мастер", "Статус", "Стоимость"
];

values.forEach((value, index) => {
    const cell = document.createElement("td");
    cell.dataset.label = labels[index];
    cell.textContent = value;
    row.append(cell);
});

        const dateCell = document.createElement("td");
        dateCell.dataset.label = "Дата";
        const date = document.createElement("time");

        date.dateTime = order.date;
        date.textContent = new Date(order.date).toLocaleDateString("ru-RU");

        dateCell.append(date);
        row.append(dateCell);

        table.append(row);
    });
    if (orders.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 7;
    cell.textContent = "Заказы не найдены";

    row.append(cell);
    table.append(row);
}

    return table;
}

export function renderCards(items) {
    const cards = document.createElement("section");
    cards.className = "cards";

    items.forEach(item => {
        const article = document.createElement("article");
        article.className = "card";

        const header = document.createElement("div");
        header.className = "card-header";

        const id = document.createElement("span");
        id.textContent = "ID: " + item.id;

        const title = document.createElement("h3");
        title.textContent = item.name || item.title;

        const status = document.createElement("span");
        status.className = "status-badge";
        status.textContent = item.status;

        header.append(id, title, status);

        const description = document.createElement("p");
        description.textContent = item.description;

        const date = document.createElement("time");
        date.dateTime = item.date;
        date.textContent = new Date(item.date).toLocaleDateString("ru-RU");

        article.append(header, description, date);
        cards.append(article);
    });

    return cards;
}
//здесь заканчиваеться 1-4  задания (это я для себя просто .)
