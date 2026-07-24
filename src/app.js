const express = require("express");

const helmet = require("helmet");
const cors = require("cors");
const compression = require("compression");

const app = express();

app.use(express.json());

app.use(helmet());

app.use(cors());

app.use(compression());

app.get("/", (req, res) => {
    res.json({
        message: "Page Pulse API Running"
    });
});

module.exports = app;