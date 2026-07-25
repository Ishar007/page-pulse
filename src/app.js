const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const compression = require("compression");

const auditRoutes = require("./routes/auditRoutes");
const errorHandler = require("./middleware/errorHandler");
const requestId = require("./middleware/requestId");
const limiter = require("./middleware/rateLimiter");

const app = express();

app.use(express.json());

app.use(helmet());
app.use(cors());
app.use(compression());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "🚀 Page Pulse API is running"
    });
});
app.use(requestId);
app.use(limiter);

app.use("/api", auditRoutes);

app.use(errorHandler);

module.exports = app;