const express = require("express");
const router = express.Router();
const { pruebaSP } = require("../controllers/reportes");

router.get("/prueba", pruebaSP);

module.exports = router;
