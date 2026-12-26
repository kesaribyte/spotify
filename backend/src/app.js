
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const authRoute = require("./routes/auth.routes");
const musicRouter = require("./routes/music.routes");
const adminRouter = require("./routes/admin.routes");

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoute);
app.use("/api/music", musicRouter);
app.use("/api/admin", adminRouter);

module.exports = app;
