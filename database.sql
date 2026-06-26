const express = require("express");
const router = express.Router();
const ins = require("../controllers/inscriptionController");

router.post("/", ins.create);

router.get("/course/:courseId", ins.getByCourse);

router.get("/user/:userId", ins.getByUser);

router.get("/export/:courseId", ins.exportByCourse);

router.delete("/:id", ins.delete);

module.exports = router;