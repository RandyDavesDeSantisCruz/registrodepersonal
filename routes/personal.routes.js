const express = require("express");
const router = express.Router();
const personalController = require("../controllers/personal.controller");

router.get("/", personalController.listar);
router.post("/", personalController.guardar);
router.put("/:codigo", personalController.actualizar);
router.delete("/:codigo", personalController.eliminar);

module.exports = router;