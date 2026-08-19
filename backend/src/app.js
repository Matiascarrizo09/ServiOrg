const express = require("express");
const app = express();
const cors = require("cors");

// Middleware
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "ServiOrg API funcionando correctamente"
    });
});

module.exports = app;