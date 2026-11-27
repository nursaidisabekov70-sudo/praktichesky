export const clients = Array.from({ length: 15 }, (_, i) => ({
    id: i + 1,
    name: ["Иван Петров", "Анна Смирнова", "Алексей Иванов", "Мария Кузнецова", "Дмитрий Соколов"][i % 5],
    description: "Клиент автосервиса",
    phone: `+7 900 123-45-${String(i + 1).padStart(2, "0")}`,
    email: `client${i + 1}@mail.ru`,
    status: ["active", "new", "inactive"][i % 3],
    date: `2026-01-${String(i + 1).padStart(2, "0")}T09:00:00.000Z`,
    address: {
        city: "Москва",
        street: `Улица Ленина, дом ${i + 1}`
    },
    notes: "Постоянный клиент автосервиса"
}));

export const vehicles = Array.from({ length: 15 }, (_, i) => ({
    id: i + 1,
    name: ["Toyota Camry", "Kia Rio", "BMW X5", "Hyundai Solaris", "Lada Vesta"][i % 5],
    description: "Автомобиль клиента",
    clientId: i + 1,
    year: 2020 + (i % 5),
    number: `А${100 + i}ВС77`,
    status: ["ready", "in_service", "waiting"][i % 3],
    date: `2026-02-${String(i + 1).padStart(2, "0")}T09:00:00.000Z`,
    details: {
        color: "Чёрный",
        engine: "2.0"
    },
    mileage: 50000 + i * 1000
}));

export const masters = Array.from({ length: 15 }, (_, i) => ({
    id: i + 1,
    name: ["Сергей Иванов", "Дмитрий Орлов", "Павел Морозов", "Андрей Фёдоров", "Олег Никитин"][i % 5],
    description: "Мастер автосервиса",
    phone: `+7 901 555-22-${String(i + 1).padStart(2, "0")}`,
    specialization: ["Моторист", "Электрик", "Механик"][i % 3],
    status: ["available", "busy", "vacation"][i % 3],
    date: `2024-03-${String(i + 1).padStart(2, "0")}T08:00:00.000Z`,
    skills: ["Ремонт", "Диагностика", "Обслуживание"],
    work: {
        shift: "09:00-18:00",
        orders: i
    },
    experience: 2 + i
}));

export const orders = Array.from({ length: 15 }, (_, i) => ({
    id: i + 1,
    title: `Заказ-наряд №${1001 + i}`,
    description: "Ремонт и обслуживание автомобиля",
    clientId: i + 1,
    vehicleId: i + 1,
    masterId: i + 1,
    status: ["new", "in_progress", "completed"][i % 3],
    date: `2026-03-${String(i + 1).padStart(2, "0")}T10:00:00.000Z`,
    services: [
        "Диагностика",
        "Ремонт автомобиля"
    ],
    price: 3000 + i * 500
}));
