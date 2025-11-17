const db = require("./config/db.js")
const dotenv = require("dotenv");
const express = require("express");
const cors = require("cors");
const employeesRouter = require("./routes/employeesRoutes.js");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api",employeesRouter)

db()

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});