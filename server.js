const express = require("express");
const path = require("node:path");

const app = express();
const port = 3000;
const properties = [
    {
        id: 1,
        name: "2-Bedroom House",
        city: "Sahiwal",
        rent: 25000
    },
    {
        id: 2,
        name: "1-Bedroom Apartment",
        city: "Chichawatni",
        rent: 18000
    }
];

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

app.listen(port, "127.0.0.1", () => {
    console.log(`Server running at http://127.0.0.1:${port}`);
});