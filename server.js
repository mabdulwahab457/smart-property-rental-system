const express = require("express");
const path = require("node:path");

const app = express();
const port = 3000;

app.get("/", (request, response) => {
    response.sendFile(path.join(__dirname, "index.html"));
});

app.get("/style.css", (request, response) => {
    response.sendFile(path.join(__dirname, "style.css"));
});

app.get("/api/health", (request, response) => {
    response.json({ status: "ok" });
});

app.listen(port, "127.0.0.1", () => {
    console.log(`Server running at http://127.0.0.1:${port}`);
});