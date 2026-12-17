require("dotenv").config();

const express = require("express");
const cors = require("cors");

const hutchRoutes = require("./routes/routes.hutch");
const callbackRoutes = require("./routes/routes.callback");
const sequelize = require("./config/db");
const app = express();
const session = require("express-session");

app.use(
  session({
    secret: process.env.JWT_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
    }
  })
);

const allowedOrigins = [
    "http://newsl.fitofyy.com",
    "https://newsl.fitofyy.com",
    "http://www.newsl.fitofyy.com",
    "https://www.newsl.fitofyy.com",

    "http://newsl.kidszonepro.com",
    "https://newsl.kidszonepro.com",
    "http://www.newsl.kidszonepro.com",
    "https://www.newsl.kidszonepro.com",

    "http://newsl.gameofyy.com",
    "https://newsl.gameofyy.com",
    "http://www.newsl.gameofyy.com",
    "https://www.newsl.gameofyy.com",

    "http://consent.hutch.lk",
    "https://consent.hutch.lk",

    "http://localhost:3000",
    "http://localhost:5173",
    "http://127.0.0.1:5173"
];


app.use(
    cors({
        origin: true,
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: [
            "Content-Type",
            "Authorization",
            "Accept",
            "msisdn",
            "x-msisdn",
            "subscriberid",
            "x-subscriber-id"
        ]
    })
);

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

app.use("/api/hutch", hutchRoutes);
app.use("/", callbackRoutes);


// app.listen(process.env.PORT, () => {
//     console.log(`Server running on ${process.env.PORT}`);
// });

sequelize
  .sync() // or sync()
  .then(() => {
    console.log("Database synced");

    app.listen(process.env.PORT, () => {
      console.log(`Server running on ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.error("DB Sync Error:", err);
  });