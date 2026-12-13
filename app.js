require("dotenv").config();

const express = require("express");
const cors = require("cors");
const personalRoutes = require("./routes/personal.routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({ ok: true, mensaje: "API de Registro de personal funcionando" });
});

app.use("/api/personal", personalRoutes);

app.listen(PORT, () => {
  console.log(`Servidor API listo en el puerto ${PORT}`);
});