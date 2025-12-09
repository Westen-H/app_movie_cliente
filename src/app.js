// IMPORTACIONES
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
require("dotenv").config();

// APP
const app = express();
const port = process.env.PORT || 3002;

// MIDDLEWARES
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// CONFIGURACIÓN DE EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// RUTAS (AQUÍ ESTABA EL PROBLEMA)
app.use("/", require("./routes/auth.routes"));
app.use("/admin", require("./routes/admin/admin.routes"));
app.use("/user", require("./routes/user/user.routes"));  // ✔ RUTA CORRECTA DEL FRONTEND

// LISTEN
app.listen(port, () => {
    console.log(`Frontend activo en http://localhost:${port}`);
});
