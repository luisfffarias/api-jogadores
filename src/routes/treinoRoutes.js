const express = require("express");
const router = express.Router();
const controller = require("../controllers/treinoController");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, controller.registrar);
router.get("/", auth, controller.listar);

module.exports = router;
