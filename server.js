const express = require("express");
const path = require("node:path");

const app = express();
const port = 3000;

app.use(express.json());

const properties = [
    { id: 1, name: "2-Bedroom House", city: "Sahiwal", rent: 25000 },
    { id: 2, name: "1-Bedroom Apartment", city: "Chichawatni", rent: 18000 }
];

let nextPropertyId = Math.max(...properties.map((property) => property.id)) + 1;

app.get("/", (request, response) => {
    response.sendFile(path.join(__dirname, "index.html"));
});

app.get("/style.css", (request, response) => {
    response.sendFile(path.join(__dirname, "style.css"));
});

app.get("/api/health", (request, response) => {
    response.json({ status: "ok" });
});

app.get("/api/properties", (request, response) => {
    response.json(properties);
});

app.post("/api/properties", (request, response) => {
    const { name, city, rent } = request.body ?? {};
    const propertyName = typeof name === "string" ? name.trim() : "";
    const propertyCity = typeof city === "string" ? city.trim() : "";

    if (!propertyName || !propertyCity || !Number.isSafeInteger(rent) || rent < 1) {
        return response.status(400).json({
            error: "Enter a property name, a city, and a positive whole-number rent."
        });
    }

    const newProperty = {
        id: nextPropertyId++,
        name: propertyName,
        city: propertyCity,
        rent
    };

    properties.push(newProperty);
    response.status(201).json(newProperty);
});

app.listen(port, "127.0.0.1", () => {
    console.log(`Server running at http://127.0.0.1:${port}`);
});