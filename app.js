// Lee el archivo .env (si existe) y carga sus valores en process.env.
// Debe ir antes que cualquier otro require que use esas variables.
require("dotenv").config();

const express = require("express");
const path = require("path");
const personalRoutes = require("./routes/personal.routes");

const app = express();
const PORT = 3000;

// Motor de vistas: EJS, con las plantillas en la carpeta /views
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware: lee los datos que envía un <form> (POST)
// y los deja disponibles en req.body
app.use(express.urlencoded({ extended: true }));

// Rutas de la aplicación
app.use("/", personalRoutes);

app.listen(PORT, () => {
  console.log(`Servidor listo en http://localhost:${PORT}`);
});
