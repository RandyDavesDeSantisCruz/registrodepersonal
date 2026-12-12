const express = require("express");
const router = express.Router();
const personalController = require("../controllers/personal.controller");

router.get("/", personalController.mostrarFormulario);
router.get("/editar/:codigo", personalController.mostrarEdicion);
router.post("/guardar", personalController.guardar);
router.post("/actualizar/:codigo", personalController.actualizar);
router.post("/eliminar/:codigo", personalController.eliminar);

module.exports = router;