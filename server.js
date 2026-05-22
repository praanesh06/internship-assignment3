const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

const loggerMiddleware = require("./middleware/loggerMiddleware");
app.use(loggerMiddleware);

// Routes
const studentRoutes = require("./routes/studentRoutes");
app.use("/students", studentRoutes);

// Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});